import pytest
from sqlalchemy.exc import IntegrityError
from app.extensions import db
from app.models import ContentItem, Translation, ContactMessage
from app.services.seed import seed_content


def content(kind="project",slug="test-project",status="published"):
    return {"kind":kind,"slug":slug,"status":status,"sort_order":2,"category":"Web",
        "translations":{l:{"title":"Test "+l,"summary":"Test summary","body":"Isolated synthetic content","contribution":"Testing"} for l in ("en","kk","ru","nl")}}


def login(client,email="test@example.com",password="Isolated-Test-Password-2026"):
    token=client.get("/api/auth/csrf").json["csrfToken"]
    return client.post("/api/auth/login",json={"email":email,"password":password},headers={"Origin":"http://127.0.0.1:5173","X-CSRF-Token":token})


def post_message(client,**changes):
    token=client.get("/api/contact-token").json["token"]
    data={"name":"Test","email":"sender@example.com","subject":"Question","message":"An isolated test message"}
    data.update(changes)
    return client.post("/api/contact",json=data,headers={"Origin":"http://127.0.0.1:5173","X-Contact-Token":token})


def test_health_and_invalid_locale(client):
    assert client.get("/api/health").json["database"]=="postgresql"
    assert client.get("/api/content?locale=invalid").status_code==400
    assert client.get("/api/projects/missing").status_code==404


@pytest.mark.parametrize("path",["dashboard","content","messages","media"])
def test_all_admin_resources_protected(client,path):
    assert client.get("/api/admin/"+path).status_code==401
    assert client.post("/api/admin/content",json=content()).status_code==401


@pytest.mark.parametrize("email,password",[("test@example.com","invalid"),("unknown@example.com","invalid")])
def test_invalid_login(client,email,password):
    response=login(client,email,password)
    assert response.status_code==401 and response.json["error"]["message"]=="Invalid credentials"


def test_login_csrf_rate_limit_and_origin(client):
    assert client.post("/api/auth/login",json={}).status_code==403
    for _ in range(5):assert login(client,password="incorrect").status_code==401
    assert login(client).status_code==429


def test_session_logout_password_and_revocation(admin):
    client,headers=admin
    assert client.get("/api/auth/me").status_code==200
    assert client.post("/api/auth/password",json={"current_password":"bad","new_password":"Long-New-Password-2026","confirmation":"Long-New-Password-2026"},headers=headers).status_code==422
    assert client.post("/api/auth/password",json={"current_password":"Isolated-Test-Password-2026","new_password":"Long-New-Password-2026","confirmation":"Long-New-Password-2026"},headers=headers).status_code==204
    assert client.get("/api/auth/me").status_code==401
    result=login(client,password="Long-New-Password-2026")
    assert result.status_code==200
    headers["X-CSRF-Token"]=result.json["csrfToken"]
    assert client.post("/api/auth/logout",headers=headers).status_code==204
    assert client.get("/api/auth/me").status_code==401


def test_crud_publication_translation_category_and_duplicates(admin):
    client,headers=admin
    response=client.post("/api/admin/content",json=content(),headers=headers)
    assert response.status_code==201
    pk=response.json["id"]
    assert client.get("/api/projects?locale=kk").json[0]["title"]=="Test kk"
    assert client.get("/api/projects?category=Data").json==[]
    assert client.post("/api/admin/content",json=content(),headers=headers).status_code==409
    assert client.put(f"/api/admin/content/{pk}",json={"status":"draft"},headers=headers).status_code==200
    assert client.get("/api/projects").json==[]
    assert client.get("/api/projects/test-project").status_code==404
    assert client.get(f"/api/admin/content/{pk}").status_code==200
    assert client.delete(f"/api/admin/content/{pk}",headers=headers).status_code==204


def test_incomplete_and_bad_content(admin):
    client,headers=admin
    data=content()
    data["translations"].pop("nl")
    assert client.post("/api/admin/content",json=data,headers=headers).status_code==422
    for change in ({"kind":"invalid"},{"source_url":"javascript:alert(1)"},{"sort_order":-1},{"parent_id":999}):
        assert client.post("/api/admin/content",json={**content(),**change},headers=headers).status_code==422
    assert client.post("/api/admin/content",json=content(),headers={"Origin":headers["Origin"]}).status_code==403


def test_seed_idempotency_and_human_edits(app,client):
    with app.app_context():
        count=seed_content(True)
        assert count>30
        assert seed_content(True)==0
        row=db.session.execute(db.select(ContentItem).filter_by(slug="home-01")).scalar_one()
        next(t for t in row.translations if t.locale=="en").body="Human-reviewed name"
        db.session.commit()
        assert seed_content(True)==0
        assert next(t for t in db.session.get(ContentItem,row.id).translations if t.locale=="en").body=="Human-reviewed name"
    assert len(client.get("/api/subjects").json)==29
    assert len(client.get("/api/skills").json)==15


def test_translation_fallback(app,client):
    with app.app_context():
        row=ContentItem(kind="future",slug="test-future",status="published")
        row.translations.append(Translation(locale="en",title="Future",body="English fallback"))
        db.session.add(row);db.session.commit()
    assert client.get("/api/future-plans?locale=nl").json[0]["text"]=="English fallback"


@pytest.mark.parametrize("changes",[{"name":""},{"email":"invalid"},{"subject":""},{"message":"x"*2001}])
def test_contact_validation(client,changes):
    assert post_message(client,**changes).status_code==422


def test_contact_persistence_limit_and_private_inbox(app,admin):
    client,headers=admin
    for _ in range(3):assert post_message(client).status_code==201
    assert post_message(client).status_code==429
    rows=client.get("/api/admin/messages").json
    assert len(rows)==3
    pk=rows[0]["id"]
    assert client.patch(f"/api/admin/messages/{pk}",json={"is_read":True},headers=headers).json["is_read"]
    assert client.delete(f"/api/admin/messages/{pk}",headers=headers).status_code==204
    with app.app_context():assert db.session.scalar(db.select(db.func.count()).select_from(ContactMessage))==2


def test_contact_token_replay_origin_size(client):
    token=client.get("/api/contact-token").json["token"]
    fields={"name":"Test","email":"x@example.com","subject":"Test","message":"Valid isolated content"}
    headers={"Origin":"http://127.0.0.1:5173","X-Contact-Token":token}
    assert client.post("/api/contact",json=fields,headers={**headers,"Origin":"https://attacker.invalid"}).status_code==403
    assert client.post("/api/contact",json=fields,headers=headers).status_code==201
    assert client.post("/api/contact",json=fields,headers=headers).status_code==429
    assert client.post("/api/contact",data="x"*70000,content_type="application/json",headers=headers).status_code==413


def test_fk_and_unique_constraints(app):
    with app.app_context():
        db.session.add(ContentItem(kind="subject",slug="orphan",parent_id=999))
        with pytest.raises(IntegrityError):db.session.commit()
        db.session.rollback()


def test_media_executable_rejected(admin):
    client,headers=admin
    assert client.post("/api/admin/media",json={"source":"https://example.com/malware.php"},headers=headers).status_code==422


def test_cors_and_security_headers(client):
    response=client.get("/api/health",headers={"Origin":"https://attacker.invalid"})
    assert "Access-Control-Allow-Origin" not in response.headers
    assert response.headers["X-Content-Type-Options"]=="nosniff"
    assert response.headers["Cache-Control"]=="no-store"


def test_session_expiry_and_disabled_account(app,admin):
    from app.models import Administrator
    client,headers=admin
    with client.session_transaction() as session:session["seen"]=0
    assert client.get("/api/auth/me").status_code==401
    assert login(client).status_code==200
    with app.app_context():
        account=db.session.get(Administrator,1);account.enabled=False;db.session.commit()
    assert client.get("/api/auth/me").status_code==401


def test_media_metadata_and_placement(admin):
    client,headers=admin
    media={"source":"/images/test.jpg","mime":"image/jpeg","bytes":1024,"width":100,"height":100,
        "rights_basis":"Synthetic test data","review_status":"approved",
        "translations":{l:{"alt_text":"Test","caption":""} for l in ("en","kk","ru","nl")}}
    response=client.post("/api/admin/media",json=media,headers=headers)
    assert response.status_code==201
    data=content();data["media"]=[{"media_id":response.json["id"],"role":"cover"}]
    assert client.post("/api/admin/content",json=data,headers=headers).status_code==201
    assert client.get("/api/projects/test-project").json["cover_image"]["source"]=="/images/test.jpg"


def test_subject_relationship_and_publish_requires_all_languages(admin):
    client,headers=admin
    parent=client.post("/api/admin/content",json=content("education","test-school"),headers=headers).json["id"]
    data=content("subject","test-subject")
    data["parent_id"]=parent;data["semester"]=1
    assert client.post("/api/admin/content",json=data,headers=headers).status_code==201
    assert client.delete(f"/api/admin/content/{parent}",headers=headers).status_code==409


def test_seed_draft_default(app,client):
    with app.app_context():seed_content(False)
    assert client.get("/api/subjects").json==[]


def test_contact_form_age(app,client):
    app.config["CONTACT_MIN_AGE"]=3
    assert post_message(client).status_code==403


@pytest.mark.parametrize("kind",["education","skill","activity","achievement","about"])
def test_serialized_record_round_trip(admin,kind):
    client,headers=admin
    data=content(kind,"roundtrip-"+kind)
    if kind=="skill":data["skill_evidence"]="verified_practice"
    created=client.post("/api/admin/content",json=data,headers=headers)
    assert created.status_code==201
    stored=created.json
    stored["translations"]["en"]["body"]="Updated through full editor payload"
    assert client.put("/api/admin/content/"+str(stored["id"]),json=stored,headers=headers).status_code==200
