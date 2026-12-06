from alembic import context
from flask import current_app
from sqlalchemy import create_engine
from sqlalchemy.pool import NullPool
from app.config import migration_url

target_metadata=current_app.extensions["migrate"].db.metadata
configured=current_app.config["SQLALCHEMY_DATABASE_URI"]
url=migration_url(configured, testing=current_app.testing,
                  production=current_app.config["ENVIRONMENT"] == "production")
if context.is_offline_mode():
    context.configure(url=url,target_metadata=target_metadata,literal_binds=True)
    with context.begin_transaction():
        context.run_migrations()
else:
    engine=create_engine(url,poolclass=NullPool)
    with engine.connect() as connection:
        context.configure(connection=connection,target_metadata=target_metadata,compare_type=True)
        with context.begin_transaction():
            context.run_migrations()
