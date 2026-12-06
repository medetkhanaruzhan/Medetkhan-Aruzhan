import json
from pathlib import Path
from app.extensions import db
from app.models import ContentItem
from app.services.github_import import import_projects
from app.services.owner_updates import apply_owner_updates
from app.services.seed import seed_content


def test_owner_updates_publish_confirmed_links_skills_and_featured_order(app, client):
    with app.app_context():
        seed_content(True)
        import_projects()
        # Simulate an installation with the old Python copy before applying the correction.
        old = json.loads((Path(__file__).resolve().parents[2]/"content/owner-public-updates.json").read_text())
        skill = db.session.execute(db.select(ContentItem).filter_by(slug="skill-01")).scalar_one()
        tr = next(t for t in skill.translations if t.locale == "en")
        tr.body = old["content_updates"]["skill-01"]["locales"]["en"]["previous"]
        db.session.commit()
        assert apply_owner_updates() > 0
        assert apply_owner_updates() == 0
    assert [p["slug"] for p in client.get("/api/projects").json[:3]] == ["scrawl", "student-marketplace", "smart-campus"]
    skills = client.get("/api/skills").json
    assert len(skills) == 15
    assert any(s["text"] == "Python" for s in skills)
    assert all(s["category"] != "repository-technology" for s in skills)
    links = {r["label"]:r["url"] for r in client.get("/api/social-links").json}
    assert links["LinkedIn"] == "https://www.linkedin.com/in/aruzhan-medetkhan-14b904342/"
    assert links["Instagram"] == "https://www.instagram.com/aryyme/"


def test_owner_updates_preserve_later_human_edits_and_drafts(app):
    with app.app_context():
        import_projects()
        apply_owner_updates()
        row = db.session.execute(db.select(ContentItem).filter_by(slug="about-01")).scalar_one()
        tr = next(t for t in row.translations if t.locale == "en")
        tr.body = "Later human-reviewed biography"
        row.status = "draft"
        social = db.session.execute(db.select(ContentItem).filter_by(slug="link-02")).scalar_one()
        social.source_url = "https://example.com/reviewed-link"
        project = db.session.execute(db.select(ContentItem).filter_by(kind="project",slug="scrawl")).scalar_one()
        project.sort_order = 500
        db.session.commit()
        assert apply_owner_updates() == 0
        assert tr.body == "Later human-reviewed biography"
        assert row.status == "draft"
        assert social.source_url == "https://example.com/reviewed-link"
        assert project.sort_order == 500
