"""Generate credentials only for an explicitly isolated local E2E database."""
import json
import os
import secrets
import sys
from pathlib import Path
from sqlalchemy.engine import make_url
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from app import create_app
from app.extensions import db
from app.models import Administrator, RateLimit
from app.services.seed import seed_content
from app.services.github_import import import_projects
from app.services.owner_updates import apply_owner_updates
from app.services.final_refinement import apply_final_refinement
from werkzeug.security import generate_password_hash

app=create_app()
url=make_url(app.config["SQLALCHEMY_DATABASE_URI"])
if url.host not in ("localhost","127.0.0.1") or not url.database.endswith(("_test","_e2e")):
    raise SystemExit("E2E setup requires a local *_test or *_e2e database")
with app.app_context():
    seed_content(True)
    import_projects()
    apply_owner_updates()
    apply_final_refinement()
    account=db.session.execute(db.select(Administrator).filter_by(username_normalized="e2e@example.invalid")).scalar_one_or_none()
    secret=secrets.token_urlsafe(32)
    if account:
        account.password_hash=generate_password_hash(secret,method="scrypt")
        account.session_version+=1
    else:
        db.session.add(Administrator(username_normalized="e2e@example.invalid",password_hash=generate_password_hash(secret,method="scrypt")))
    db.session.execute(db.delete(RateLimit))
    db.session.commit()
path=Path(os.environ.get("E2E_CREDENTIALS_PATH","/tmp/portfolio-e2e-credentials.json"))
fd=os.open(path,os.O_WRONLY|os.O_CREAT|os.O_TRUNC,0o600)
with os.fdopen(fd,"w") as output:
    json.dump({"email":"e2e@example.invalid","password":secret},output)
os.chmod(path,0o600)
print("Isolated E2E account prepared; credentials written privately.")
