"""Import reviewed owner prose and photographs without replacing later CMS edits."""
import json
from pathlib import Path
import click
from ..extensions import db
from ..models import ContentItem, Translation, Media, MediaTranslation, ContentMedia


def apply_final_refinement():
    data = json.loads((Path(__file__).resolve().parents[3] / "content/final-refinement.json").read_text())
    changed = 0
    policy = db.session.scalar(db.select(ContentItem).filter_by(kind="privacy", slug="priv-01"))
    if policy:
        for tr in policy.translations:
            spec = data["updates"].get(tr.locale)
            if spec and tr.body == spec["previous"]:
                tr.body = spec["text"]
                if tr.title == spec["previous"][:500]:
                    tr.title = spec["text"][:500]
                changed += 1
    for spec in data["records"]:
        row = db.session.scalar(db.select(ContentItem).filter_by(kind=spec["kind"], slug=spec["slug"]))
        if row:
            continue
        row = ContentItem(kind=spec["kind"], slug=spec["slug"], status="published", sort_order=100 + changed)
        for locale, body in spec["body"].items():
            row.translations.append(Translation(locale=locale, title=spec["title"][locale], body=body))
        db.session.add(row)
        changed += 1
    db.session.flush()
    for spec in data["media"]:
        media = db.session.scalar(db.select(Media).filter_by(storage_key=spec["source"]))
        if media:
            continue  # Preserve review state, translations and deliberate placement changes.
        media = Media(storage_key=spec["source"], mime="image/webp", bytes=spec["bytes"],
                      width=spec["width"], height=spec["height"], review_status="approved",
                      rights_basis="Owner supplied and authorized for this portfolio, 2026-12-06")
        for locale, values in spec["translations"].items():
            media.translations.append(MediaTranslation(locale=locale, **values))
        db.session.add(media)
        db.session.flush()
        place = spec["placement"]
        item = db.session.scalar(db.select(ContentItem).filter_by(kind=place["kind"], slug=place["slug"]))
        if item:
            # Do not replace an existing profile portrait selected through the CMS.
            portrait = place["role"] == "portrait"
            occupied = portrait and any(p.role == "portrait" for p in item.placements)
            if not occupied:
                item.placements.append(ContentMedia(media_id=media.id, role=place["role"], position=spec["position"]))
        changed += 1
    db.session.commit()
    return changed


def register_final_refinement(app):
    @app.cli.command("apply-final-refinement")
    def command():
        click.echo(f"Applied {apply_final_refinement()} reviewed records/assets; existing CMS edits preserved.")
