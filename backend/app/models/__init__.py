from datetime import datetime, timezone
from sqlalchemy import CheckConstraint, UniqueConstraint
from ..extensions import db


def now():
    return datetime.now(timezone.utc)


class Timestamps:
    created_at = db.Column(db.DateTime(timezone=True), nullable=False, default=now)
    updated_at = db.Column(db.DateTime(timezone=True), nullable=False, default=now, onupdate=now)


class Administrator(Timestamps, db.Model):
    __tablename__ = "administrators"
    id = db.Column(db.Integer, primary_key=True)
    username_normalized = db.Column(db.String(254), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    session_version = db.Column(db.Integer, nullable=False, default=1)
    enabled = db.Column(db.Boolean, nullable=False, default=True)


class ContentItem(Timestamps, db.Model):
    __tablename__ = "content_items"
    id = db.Column(db.Integer, primary_key=True)
    kind = db.Column(db.String(32), nullable=False)
    slug = db.Column(db.String(100), nullable=False)
    parent_id = db.Column(db.Integer, db.ForeignKey("content_items.id", ondelete="RESTRICT"))
    status = db.Column(db.String(20), nullable=False, default="draft")
    sort_order = db.Column(db.Integer, nullable=False, default=0)
    semester = db.Column(db.Integer)
    course_completion = db.Column(db.String(20))
    category = db.Column(db.String(100))
    skill_evidence = db.Column(db.String(32))
    development_status = db.Column(db.String(50))
    source_url = db.Column(db.String(2000))
    demo_url = db.Column(db.String(2000))
    event_date = db.Column(db.Date)
    issuer = db.Column(db.String(200))
    translations = db.relationship("Translation", cascade="all, delete-orphan", backref="item", passive_deletes=True)
    placements = db.relationship("ContentMedia", cascade="all, delete-orphan", passive_deletes=True)
    __table_args__ = (
        UniqueConstraint("kind", "slug"),
        CheckConstraint("status in ('draft','published')"),
        CheckConstraint("kind in ('profile','about','interest','future','privacy','education','subject','project','skill','achievement','activity','social_link')"),
        CheckConstraint("semester is null or semester between 1 and 20"),
        CheckConstraint("skill_evidence is null or skill_evidence in ('suggested','owner_reported_learning','verified_practice')"),
        db.Index("ix_content_public", "kind", "status", "sort_order"),
    )


class Translation(Timestamps, db.Model):
    __tablename__ = "translations"
    content_item_id = db.Column(db.Integer, db.ForeignKey("content_items.id", ondelete="CASCADE"), primary_key=True)
    locale = db.Column(db.String(2), primary_key=True)
    title = db.Column(db.String(500), nullable=False, default="")
    summary = db.Column(db.Text, nullable=False, default="")
    body = db.Column(db.Text, nullable=False, default="")
    contribution = db.Column(db.Text, nullable=False, default="")
    __table_args__ = (CheckConstraint("locale in ('en','kk','ru','nl')"),)


class ProjectSkill(db.Model):
    __tablename__ = "project_skills"
    project_id = db.Column(db.Integer, db.ForeignKey("content_items.id", ondelete="CASCADE"), primary_key=True)
    skill_id = db.Column(db.Integer, db.ForeignKey("content_items.id", ondelete="CASCADE"), primary_key=True)


class Media(Timestamps, db.Model):
    __tablename__ = "media"
    id = db.Column(db.Integer, primary_key=True)
    storage_key = db.Column(db.String(2000), unique=True, nullable=False)
    mime = db.Column(db.String(30), nullable=False)
    bytes = db.Column(db.Integer, nullable=False)
    width = db.Column(db.Integer, nullable=False)
    height = db.Column(db.Integer, nullable=False)
    rights_basis = db.Column(db.String(500), nullable=False)
    attribution = db.Column(db.String(500), nullable=False, default="")
    review_status = db.Column(db.String(20), nullable=False, default="pending")
    translations = db.relationship("MediaTranslation", cascade="all, delete-orphan", passive_deletes=True)
    __table_args__ = (
        CheckConstraint("bytes > 0 and bytes <= 10000000"),
        CheckConstraint("width > 0 and height > 0 and width <= 8000 and height <= 8000"),
        CheckConstraint("review_status in ('pending','approved')"),
        CheckConstraint("mime in ('image/jpeg','image/png','image/webp','image/avif')"),
    )


class ContentMedia(db.Model):
    __tablename__ = "content_media"
    content_item_id = db.Column(db.Integer, db.ForeignKey("content_items.id", ondelete="CASCADE"), primary_key=True)
    media_id = db.Column(db.Integer, db.ForeignKey("media.id", ondelete="RESTRICT"), primary_key=True)
    asset = db.relationship("Media")
    role = db.Column(db.String(20), nullable=False)
    position = db.Column(db.Integer, nullable=False, default=0)
    cover_slot = db.Column(db.Integer)
    __table_args__ = (
        UniqueConstraint("content_item_id", "role", "position"),
        UniqueConstraint("content_item_id", "cover_slot"),
        CheckConstraint("cover_slot is null or cover_slot = 1"),
        CheckConstraint("role in ('cover','gallery','portrait')"),
        CheckConstraint("position >= 0"),
    )


class MediaTranslation(db.Model):
    __tablename__ = "media_translations"
    media_id = db.Column(db.Integer, db.ForeignKey("media.id", ondelete="CASCADE"), primary_key=True)
    locale = db.Column(db.String(2), primary_key=True)
    alt_text = db.Column(db.String(500), nullable=False)
    caption = db.Column(db.String(1000), nullable=False, default="")
    __table_args__ = (CheckConstraint("locale in ('en','kk','ru','nl')"),)


class ContactMessage(Timestamps, db.Model):
    __tablename__ = "contact_messages"
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    reply_email = db.Column(db.String(254), nullable=False)
    subject = db.Column(db.String(120), nullable=False)
    body = db.Column(db.String(2000), nullable=False)
    received_at = db.Column(db.DateTime(timezone=True), nullable=False, default=now, index=True)
    is_read = db.Column(db.Boolean, nullable=False, default=False)
    __table_args__ = (db.Index("ix_messages_read_date", "is_read", "received_at"),)


class RateLimit(db.Model):
    __tablename__ = "rate_limits"
    scope = db.Column(db.String(40), primary_key=True)
    bucket_hash = db.Column(db.String(64), primary_key=True)
    count = db.Column(db.Integer, nullable=False, default=0)
    window_started_at = db.Column(db.DateTime(timezone=True), nullable=False, default=now)
    expires_at = db.Column(db.DateTime(timezone=True), nullable=False, index=True)
    blocked_until = db.Column(db.DateTime(timezone=True))
    __table_args__ = (CheckConstraint("count >= 0"),)
