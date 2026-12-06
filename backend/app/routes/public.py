from flask import Blueprint, abort, jsonify, request
from ..extensions import db
from ..models import ContentItem
from ..services.content import published, record, project, snapshot
from ..schemas.validation import LOCALES

bp = Blueprint("public", __name__)


def locale():
    value = request.args.get("locale", "en")
    if value not in LOCALES:
        abort(400, description="Unsupported locale")
    return value


@bp.get("/health")
def health():
    db.session.execute(db.text("SELECT 1"))
    return jsonify(status="ok", database="postgresql")


@bp.get("/content")
def content():
    return jsonify(snapshot(locale()))


@bp.get("/profile")
def profile():
    data = snapshot(locale())
    values = {r["id"]: r["text"] for r in data["records"]}
    return jsonify(name=values.get("HOME-01", ""), introduction=values.get("HOME-02", ""),
        biography=values.get("ABOUT-01", ""), portrait=data["profile_photo"])


RESOURCES = {"education": "education", "subjects": "subject", "skills": "skill", "activities": "activity",
    "achievements": "achievement", "social-links": "social_link", "future-plans": "future", "privacy": "privacy"}


@bp.get("/<resource>")
def listing(resource):
    if resource not in RESOURCES:
        abort(404)
    lang = locale()
    rows = [record(i, lang) for i in published(RESOURCES[resource]) if i.kind != "skill" or (i.skill_evidence != "suggested" and i.category != "repository-technology")]
    if resource == "social-links":
        return jsonify([{"label": r["text"], "url": r["value"]} for r in rows if r["value"]])
    return jsonify(rows)


@bp.get("/projects")
def projects():
    lang = locale()
    category = request.args.get("category")
    return jsonify([project(i, lang) for i in published("project") if not category or i.category == category])


@bp.get("/projects/<slug>")
def project_detail(slug):
    lang = locale()
    item = db.session.execute(db.select(ContentItem).filter_by(kind="project", slug=slug, status="published")).scalar_one_or_none()
    if not item:
        abort(404)
    return jsonify(project(item, lang))
