"""Import reviewed project summaries without executing code from source repositories."""
import json
import re
from pathlib import Path
import click
from ..extensions import db
from ..models import ContentItem, Translation, ProjectSkill


def import_projects():
    catalog = json.loads((Path(__file__).resolve().parents[3] / "content/github-projects.json").read_text())
    created = 0
    for position, entry in enumerate(catalog["projects"]):
        existing = db.session.execute(db.select(ContentItem).filter_by(kind="project", slug=entry["slug"])).scalar_one_or_none()
        if existing:
            continue  # Human-reviewed edits and publication choices take priority.
        project = ContentItem(kind="project", slug=entry["slug"], status=entry["status"],
                              sort_order=position, category=entry["category"], source_url=entry["source_url"])
        for locale, fields in entry["translations"].items():
            project.translations.append(Translation(locale=locale, **fields))
        db.session.add(project)
        db.session.flush()
        for tech in entry["technologies"]:
            slug = "repo-tech-" + re.sub(r"[^a-z0-9]+", "-", tech.lower()).strip("-")
            record = db.session.execute(db.select(ContentItem).filter_by(kind="skill", slug=slug)).scalar_one_or_none()
            if not record:
                # Technical taxonomy for project labels, deliberately excluded from personal Skills.
                record = ContentItem(kind="skill", slug=slug, status="published",
                                     category="repository-technology", skill_evidence="verified_practice")
                for locale in ("en", "kk", "ru", "nl"):
                    record.translations.append(Translation(locale=locale, title=tech, body=tech))
                db.session.add(record)
                db.session.flush()
            db.session.add(ProjectSkill(project_id=project.id, skill_id=record.id))
        created += 1
    social = db.session.execute(db.select(ContentItem).filter_by(kind="social_link",slug="github-profile")).scalar_one_or_none()
    if not social:
        social = ContentItem(kind="social_link", slug="github-profile", status="published",
                             category="github", source_url=catalog["profile_url"])
        for locale in ("en", "kk", "ru", "nl"):
            social.translations.append(Translation(locale=locale, title="GitHub", body="GitHub"))
        db.session.add(social)
    db.session.commit()
    return created


def register_import(app):
    @app.cli.command("import-github-projects")
    def command():
        click.echo(f"Imported {import_projects()} reviewed projects; existing records preserved.")
