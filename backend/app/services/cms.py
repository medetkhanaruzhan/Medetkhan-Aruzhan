from datetime import date
from flask import abort
from ..extensions import db
from ..models import ContentItem, Translation, ProjectSkill, ContentMedia, Media
from ..schemas.validation import text, integer, url, email, KINDS, LOCALES


def serialize(item):
    result = {c.name: getattr(item, c.name) for c in ContentItem.__table__.columns if c.name not in ("created_at","updated_at")}
    result["event_date"] = item.event_date.isoformat() if item.event_date else None
    result["translations"] = {t.locale: {k: getattr(t,k) for k in ("title","summary","body","contribution")} for t in item.translations}
    result["skill_ids"] = list(db.session.execute(db.select(ProjectSkill.skill_id).filter_by(project_id=item.id)).scalars())
    result["media"] = [{"media_id": p.media_id, "role":p.role,"position":p.position} for p in item.placements]
    return result


def save(data, item=None):
    if not isinstance(data, dict):
        abort(422)
    kind = data.get("kind", item.kind if item else None)
    if kind not in KINDS or (item and kind != item.kind):
        abort(422, description="Invalid content kind")
    import re
    slug = text(data.get("slug", item.slug if item else ""), 1, 100)
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
        abort(422, description="Invalid slug")
    item = item or ContentItem(kind=kind, slug=slug)
    if kind in ("profile", "privacy") and slug != {"profile":"home-01","privacy":"priv-01"}[kind]:
        abort(422, description="Use the existing singleton record")
    item.slug = slug
    item.sort_order = integer(data.get("sort_order", item.sort_order or 0))
    item.status = data.get("status", item.status or "draft")
    if item.status not in ("draft", "published"):
        abort(422)
    for key in ("category","development_status","issuer"):
        if key in data:
            setattr(item, key, text(data[key] or "", 0, 200) or None)
    for key in ("source_url","demo_url"):
        if key in data:
            setattr(item,key, "mailto:" + email(data[key].removeprefix("mailto:")) if kind == "social_link" and item.category == "email" and data[key] else url(data[key]))
    if "semester" in data:
        item.semester = integer(data["semester"], 1, 20) if data["semester"] is not None else None
    if "course_completion" in data:
        value = data["course_completion"]
        if value not in (None, "completed", "in_progress"):
            abort(422)
        item.course_completion = value
    if "event_date" in data:
        try:
            item.event_date = date.fromisoformat(data["event_date"]) if data["event_date"] else None
        except (TypeError,ValueError):
            abort(422)
    if "skill_evidence" in data:
        if data["skill_evidence"] not in (None, "suggested", "owner_reported_learning","verified_practice"):
            abort(422)
        item.skill_evidence = data["skill_evidence"]
    parent_id = data.get("parent_id",item.parent_id)
    if parent_id is not None:
        parent = db.session.get(ContentItem,integer(parent_id,1))
        if kind != "subject" or not parent or parent.kind != "education":
            abort(422, description="Subject needs an education parent")
    item.parent_id = parent_id
    translations = data.get("translations")
    if translations is not None:
        if not isinstance(translations,dict) or not set(translations) <= set(LOCALES):
            abort(422)
        existing = {t.locale:t for t in item.translations}
        for lang, fields in translations.items():
            if not isinstance(fields,dict):
                abort(422)
            tr = existing.get(lang)
            if not tr:
                tr=Translation(locale=lang)
                item.translations.append(tr)
            for key in ("title","summary","body","contribution"):
                if key in fields:
                    setattr(tr,key,text(fields[key],0,500 if key=="title" else 20000))
    if item.status == "published":
        if {t.locale for t in item.translations if (t.title or "").strip() and (t.body or "").strip()} != set(LOCALES):
            abort(422, description="Four complete translations required to publish")
        if kind == "skill" and item.skill_evidence not in ("owner_reported_learning","verified_practice"):
            abort(422, description="Confirm skill evidence first")
    db.session.add(item)
    db.session.flush()
    if "skill_ids" in data and (kind == "project" or data["skill_ids"]):
        if kind != "project" or not isinstance(data["skill_ids"],list):
            abort(422)
        ids = set(integer(i,1) for i in data["skill_ids"])
        for pk in ids:
            skill = db.session.get(ContentItem,pk)
            if not skill or skill.kind != "skill":
                abort(422)
        db.session.execute(db.delete(ProjectSkill).filter_by(project_id=item.id))
        for pk in ids:db.session.add(ProjectSkill(project_id=item.id,skill_id=pk))
    if "media" in data:
        if not isinstance(data["media"],list) or len(data["media"]) > 30:
            abort(422)
        db.session.execute(db.delete(ContentMedia).filter_by(content_item_id=item.id))
        db.session.flush()
        for position, placement in enumerate(data["media"]):
            if not isinstance(placement,dict):abort(422)
            asset = db.session.get(Media, integer(placement.get("media_id"),1))
            role = placement.get("role")
            if not asset or role not in ("portrait","cover","gallery") or (item.status=="published" and asset.review_status != "approved"):
                abort(422, description="Approved media reference required")
            db.session.add(ContentMedia(content_item_id=item.id,media_id=asset.id,role=role,position=position,cover_slot=1 if role in ("cover","portrait") else None))
    db.session.flush()
    if item.status == "published":
        for placement in db.session.execute(db.select(ContentMedia).filter_by(content_item_id=item.id)).scalars():
            asset = db.session.get(Media, placement.media_id)
            if asset.review_status != "approved":
                abort(422, description="Media approval required")
    db.session.commit()
    return item
