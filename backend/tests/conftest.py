import os
import sys
from pathlib import Path
import pytest
from flask_migrate import upgrade
from sqlalchemy import text

sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from app import create_app
from app.extensions import db
from app.models import Administrator
from werkzeug.security import generate_password_hash

TEST_URL=os.environ.get("TEST_DATABASE_URL","postgresql+psycopg://portfolio_test@127.0.0.1:55439/portfolio_test")
# Never permit a remote or non-test database for destructive test cleanup.
from sqlalchemy.engine import make_url
parsed=make_url(TEST_URL)
if parsed.host not in ("127.0.0.1","localhost") or not parsed.database.endswith("_test"):
    raise RuntimeError("Tests require an isolated local *_test PostgreSQL database")


@pytest.fixture()
def app():
    app=create_app({"TESTING":True,"SECRET_KEY":"test-only-random-secret-key-00000000000",
        "SQLALCHEMY_DATABASE_URI":TEST_URL,"CONTACT_MIN_AGE":0,"SESSION_COOKIE_SECURE":False})
    with app.app_context():
        upgrade(directory=str(Path(__file__).resolve().parents[1]/"migrations"))
        tables=", ".join('"' + t + '"' for t in db.metadata.tables)
        db.session.execute(text("TRUNCATE "+tables+" RESTART IDENTITY CASCADE"))
        db.session.add(Administrator(username_normalized="test@example.com",password_hash=generate_password_hash("Isolated-Test-Password-2026")))
        db.session.commit()
    yield app
    with app.app_context():
        db.session.remove()
        db.engine.dispose()


@pytest.fixture()
def client(app):
    return app.test_client()


@pytest.fixture()
def admin(client):
    token=client.get("/api/v1/auth/csrf").json["csrfToken"]
    result=client.post("/api/v1/auth/login",json={"email":"test@example.com","password":"Isolated-Test-Password-2026"},
        headers={"Origin":"http://127.0.0.1:5173","X-CSRF-Token":token})
    assert result.status_code==200
    return client, {"Origin":"http://127.0.0.1:5173","X-CSRF-Token":result.json["csrfToken"]}
