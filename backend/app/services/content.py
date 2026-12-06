from ..extensions import db
from ..models import ContentItem, Translation, ContentMedia, Media, MediaTranslation, ProjectSkill

LOCALES = ("en", "kk", "ru", "nl")


def translation(item, locale):
    return next((t for t in item.translations if t.locale == locale), None) or next((t for t in item.translations if t.locale == "en"), None)


def media_data(media_id, locale):
    media = db.session.get(Media, media_id)
    if not media or media.review_status != "approved":
        return None
    tr = db.session.get(MediaTranslation, (media.id, locale)) or db.session.get(MediaTranslation, (media.id, "en"))
    return {"source": media.storage_key, "alt": tr.alt_text, "caption": tr.caption} if tr else None


def record(item, locale):
    tr = translation(item, locale)
    value = tr.body if tr else ""
    return dict(id=item.slug.upper(), database_id=item.id, section={
        "subject": "courses", "activity": "activities", "achievement": "achievements",
        "skill": "skills", "social_link": "contact", "interest": "interests",
    }.get(item.kind, item.kind), text=value, privacy="Public", status=item.status, source="database",
        semester=item.semester, completion_status=item.course_completion, category=item.category,
        evidence_level=item.skill_evidence, value=item.source_url,
        channel="email" if item.category == "email" else item.category)


def project(item, locale):
    tr = translation(item, locale)
    placements = db.session.execute(db.select(ContentMedia).filter_by(content_item_id=item.id).order_by(ContentMedia.position)).scalars()
    images = [(p, media_data(p.media_id, locale)) for p in placements]
    skills = db.session.execute(db.select(ContentItem).join(ProjectSkill, ProjectSkill.skill_id == ContentItem.id)
        .where(ProjectSkill.project_id == item.id, ContentItem.status == "published")).scalars()
    return dict(slug=item.slug, title=tr.title if tr else "", short_description=tr.summary if tr else "",
        detailed_description=tr.body if tr else "", technologies=[translation(s, locale).title for s in skills if translation(s, locale)],
        category=item.category or "", status=item.status, github_url=item.source_url, live_demo_url=item.demo_url,
        cover_image=next((m for p,m in images if m and p.role == "cover"), None),
        gallery=[m for p,m in images if m and p.role == "gallery"],
        personal_contribution=tr.contribution if tr else "", development_status=item.development_status)


def published(kind=None):
    query = db.select(ContentItem).where(ContentItem.status == "published")
    if kind:
        query = query.where(ContentItem.kind == kind)
    return db.session.execute(query.order_by(ContentItem.sort_order, ContentItem.id)).scalars().all()


def snapshot(locale):
    items = [item for item in published() if item.kind != "skill" or (item.skill_evidence != "suggested" and item.category != "repository-technology")]
    records = [record(item, locale) for item in items if item.kind != "project"]
    # Stable T2 IDs are preserved in the content slug.
    for row in records:
        row["id"] = row["id"].upper()
    profile = next((i for i in items if i.kind == "profile"), None)
    photo = None
    if profile:
        placement = db.session.execute(db.select(ContentMedia).filter_by(content_item_id=profile.id, role="portrait")).scalar_one_or_none()
        photo = media_data(placement.media_id, locale) if placement else None
    return dict(professional_title=(translation(profile, locale).summary if profile and translation(profile, locale) else ""), records=records, projects=[project(i, locale) for i in items if i.kind == "project"],
        profile_photo=photo or {"source": None, "alt": None}, additional_social_links=[])
