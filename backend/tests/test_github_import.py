from app.extensions import db
from app.models import ContentItem, ProjectSkill
from app.services.github_import import import_projects


def test_catalog_import_preserves_edits_and_keeps_taxonomy_off_personal_skills(app, client):
    with app.app_context():
        assert import_projects() == 20
        project = db.session.execute(db.select(ContentItem).filter_by(slug="scrawl", kind="project")).scalar_one()
        assert {t.locale for t in project.translations} == {"en", "kk", "ru", "nl"}
        english = next(t for t in project.translations if t.locale == "en")
        assert "backend" in english.contribution.lower()
        english.body = "Human-reviewed replacement"
        project.status = "draft"
        db.session.commit()
        assert import_projects() == 0
        assert english.body == "Human-reviewed replacement"
        assert project.status == "draft"
        assert db.session.execute(db.select(ProjectSkill)).first() is not None

    snapshot = client.get("/api/v1/content?locale=ru").json
    assert len(snapshot["projects"]) == 19
    assert not any(r["category"] == "repository-technology" for r in snapshot["records"])
    assert client.get("/api/v1/skills").json == []
    assert client.get("/api/v1/projects/scrawl").status_code == 404
    marketplace = client.get("/api/v1/projects/student-marketplace?locale=en").json
    assert all(term in marketplace["personal_contribution"].lower() for term in ("rbac", "frontend", "messaging"))
    assert "Python" in marketplace["technologies"]
    assert len(client.get("/api/v1/social-links").json) == 1
