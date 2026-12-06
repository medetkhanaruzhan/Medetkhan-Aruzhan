from flask import Blueprint, abort, jsonify, request
from ..extensions import db
from ..models import ContentItem, ContactMessage, Media, MediaTranslation
from ..schemas.validation import text, integer, url, LOCALES, KINDS
from ..security.guards import authenticated
from ..services.cms import save, serialize

bp = Blueprint("admin", __name__)


def message_data(m):
    return dict(id=m.id,name=m.name,email=m.reply_email,subject=m.subject,message=m.body,
        received_at=m.received_at.isoformat(),is_read=m.is_read)


@bp.get("/admin/dashboard")
@authenticated
def dashboard():
    count = lambda model, *filters: db.session.scalar(db.select(db.func.count()).select_from(model).where(*filters))
    return jsonify(content=count(ContentItem), drafts=count(ContentItem,ContentItem.status=="draft"),
        messages=count(ContactMessage), unread=count(ContactMessage,ContactMessage.is_read.is_(False)))


@bp.get("/admin/content")
@authenticated
def listing():
    query = db.select(ContentItem).order_by(ContentItem.sort_order,ContentItem.id)
    kind = request.args.get("kind")
    if kind:
        if kind not in KINDS:abort(422)
        query = query.where(ContentItem.kind==kind)
    if request.args.get("q"):
        query = query.where(ContentItem.slug.ilike("%"+request.args["q"][:100]+"%"))
    return jsonify([serialize(i) for i in db.session.execute(query).scalars()])


@bp.post("/admin/content")
@authenticated
def create():
    return jsonify(serialize(save(request.get_json()))),201


@bp.route("/admin/content/<int:pk>",methods=["GET","PUT","DELETE"])
@authenticated
def item(pk):
    row=db.session.get(ContentItem,pk)
    if not row:abort(404)
    if request.method=="GET":return jsonify(serialize(row))
    if request.method=="PUT":return jsonify(serialize(save(request.get_json(),row)))
    if row.kind in ("profile","privacy"):abort(422,description="Edit singleton instead of deleting")
    db.session.delete(row)
    db.session.commit()
    return "",204


@bp.get("/admin/messages")
@authenticated
def messages():
    q=request.args.get("q","")[:100]
    query=db.select(ContactMessage).order_by(ContactMessage.received_at.desc())
    if q:
        query=query.where(db.or_(ContactMessage.subject.ilike("%"+q+"%"),ContactMessage.reply_email.ilike("%"+q+"%"),ContactMessage.body.ilike("%"+q+"%")))
    return jsonify([message_data(m) for m in db.session.execute(query.limit(500)).scalars()])


@bp.route("/admin/messages/<int:pk>",methods=["PATCH","DELETE"])
@authenticated
def message(pk):
    row=db.session.get(ContactMessage,pk)
    if not row:abort(404)
    if request.method=="DELETE":
        db.session.delete(row)
        db.session.commit()
        return "",204
    data=request.get_json()
    if not isinstance(data,dict) or type(data.get("is_read")) is not bool:abort(422)
    row.is_read=data["is_read"]
    db.session.commit()
    return jsonify(message_data(row))


@bp.route("/admin/media",methods=["GET","POST"])
@authenticated
def media():
    if request.method=="GET":
        return jsonify([dict(id=m.id,source=m.storage_key,review_status=m.review_status,rights_basis=m.rights_basis,
            mime=m.mime,bytes=m.bytes,width=m.width,height=m.height,attribution=m.attribution,
            translations={t.locale:dict(alt_text=t.alt_text,caption=t.caption) for t in m.translations}) for m in db.session.execute(db.select(Media)).scalars()])
    return save_media(request.get_json())


@bp.put("/admin/media/<int:pk>")
@authenticated
def update_media(pk):
    row=db.session.get(Media,pk)
    if not row:abort(404)
    return save_media(request.get_json(),row)


def save_media(data,row=None):
    if not isinstance(data,dict):abort(422)
    source=url(data.get("source"),media=True)
    if not source:abort(422)
    mime=data.get("mime")
    if mime not in ("image/jpeg","image/png","image/webp","image/avif"):abort(422)
    translations=data.get("translations")
    approved=data.get("review_status","pending")=="approved"
    if not isinstance(translations,dict) or not set(translations)<=set(LOCALES):abort(422)
    if approved and set(translations)!=set(LOCALES):abort(422,description="Four alt translations required")
    created=row is None
    if created:row=Media()
    values=dict(storage_key=source,mime=mime,bytes=integer(data.get("bytes"),1,10000000),
        width=integer(data.get("width"),1,8000),height=integer(data.get("height"),1,8000),
        rights_basis=text(data.get("rights_basis"),1,500),attribution=text(data.get("attribution",""),0,500),
        review_status="approved" if approved else "pending")
    for key,value in values.items():setattr(row,key,value)
    db.session.add(row)
    row.translations.clear()
    db.session.flush()
    for lang,tr in translations.items():
        if not isinstance(tr,dict):abort(422)
        row.translations.append(MediaTranslation(locale=lang,alt_text=text(tr.get("alt_text"),1,500),caption=text(tr.get("caption",""),0,1000)))
    db.session.commit()
    return jsonify(id=row.id),201 if created else 200
