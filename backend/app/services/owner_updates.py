"""Explicit, repeatable owner-confirmed content corrections; preserve unrelated CMS edits."""
import json
from pathlib import Path
import click
from ..extensions import db
from ..models import ContentItem, Translation
from .seed import seed_content
from ..schemas.validation import url


def apply_owner_updates():
    data = json.loads((Path(__file__).resolve().parents[3]/"content/owner-public-updates.json").read_text())
    changed = seed_content(True)  # Add only missing owner records, including newly confirmed skills.
    for slug, spec in data["content_updates"].items():
        row = db.session.execute(db.select(ContentItem).filter_by(kind=spec["kind"], slug=slug)).scalar_one_or_none()
        if not row:
            continue
        for locale, values in spec["locales"].items():
            tr = next((t for t in row.translations if t.locale == locale), None)
            if tr and tr.body == values["previous"] and tr.body != values["text"]:
                tr.body = values["text"]
                if tr.title == values["previous"][:500]:
                    tr.title = values["text"][:500]
                changed += 1
    for link in data["social_links"]:
        row = db.session.execute(db.select(ContentItem).filter_by(kind="social_link", slug=link["slug"])).scalar_one_or_none()
        if row:
            continue  # A later CMS edit or publication choice wins.
        row = ContentItem(kind="social_link", slug=link["slug"], category=link["category"],
                          source_url=url(link["url"]), status="published", sort_order=100)
        for locale in ("en", "kk", "ru", "nl"):
            row.translations.append(Translation(locale=locale, title=link["label"], body=link["label"]))
        db.session.add(row)
        changed += 1
    for slug, order in data["project_order"].items():
        row = db.session.execute(db.select(ContentItem).filter_by(kind="project", slug=slug)).scalar_one_or_none()
        if row and row.sort_order == order["previous"] and row.sort_order != order["value"]:
            row.sort_order = order["value"]
            changed += 1
    db.session.commit()
    return changed


def register_owner_updates(app):
    @app.cli.command("apply-owner-updates")
    def command():
        click.echo(f"Applied {apply_owner_updates()} owner-confirmed updates; unrelated edits preserved.")
