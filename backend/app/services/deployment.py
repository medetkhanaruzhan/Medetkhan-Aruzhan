"""Read-only operator check. Never migrate, seed or create accounts at startup."""
from pathlib import Path
import click
from alembic.runtime.migration import MigrationContext
from alembic.script import ScriptDirectory
from sqlalchemy import inspect
from ..extensions import db
from ..models import Administrator, ContentItem


def register_deployment_check(app):
    @app.cli.command("check-deployment")
    @click.option("--ready", is_flag=True, help="Also require an administrator and published profile/projects.")
    def check(ready):
        try:
            connection = db.session.connection()
            connection.exec_driver_sql("SET TRANSACTION READ ONLY")
            connection.exec_driver_sql("SELECT 1")
            missing = set(db.metadata.tables) - set(inspect(connection).get_table_names())
            if missing:
                raise click.ClickException("Application tables missing. Review and run migrations separately.")
            current = MigrationContext.configure(connection).get_current_revision()
            head = ScriptDirectory(str(Path(__file__).resolve().parents[2] / "migrations")).get_current_head()
            if current != head:
                raise click.ClickException("Migration revision is behind the reviewed head. Do not stamp an unknown schema.")
            admins = db.session.scalar(db.select(db.func.count()).select_from(Administrator).where(Administrator.enabled.is_(True)))
            def count(kind):
                return db.session.scalar(db.select(db.func.count()).select_from(ContentItem).where(
                    ContentItem.kind == kind, ContentItem.status == "published"))
            profile, projects = count("profile"), count("project")
            if ready and (not admins or not profile or not projects):
                raise click.ClickException("Schema is current, but an enabled administrator and published profile/projects are required.")
            click.echo(f"Read-only check passed: migration current, enabled admins={admins}, published profiles={profile}, projects={projects}.")
        except click.ClickException:
            raise
        except Exception:
            raise click.ClickException("Database check failed. Verify private connection settings; no changes were applied.") from None
        finally:
            db.session.rollback()
