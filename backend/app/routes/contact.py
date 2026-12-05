import secrets
import time
from flask import Blueprint, abort, current_app, jsonify, request
from itsdangerous import URLSafeTimedSerializer, BadSignature, SignatureExpired
from ..extensions import db
from ..models import ContactMessage
from ..schemas.validation import email, text
from ..security.guards import bucket, consume, source

bp = Blueprint("contact", __name__)


def signer():
    return URLSafeTimedSerializer(current_app.secret_key, salt="contact-form")


@bp.get("/contact-token")
def token():
    consume("form-token", source(), 60, 600)
    stamp = time.time()
    return jsonify(token=signer().dumps({"source": bucket(source()), "time": stamp, "nonce": secrets.token_hex(16)}),
        minDelayMs=current_app.config["CONTACT_MIN_AGE"] * 1000)


@bp.post("/contact")
def contact():
    if request.headers.get("Origin") != current_app.config["FRONTEND_ORIGIN"]:
        abort(403, description="Origin denied")
    data = request.get_json()
    if not isinstance(data, dict):
        abort(422)
    name, address = text(data.get("name"), 1, 100), email(data.get("email"))
    subject, message = text(data.get("subject"), 1, 120), text(data.get("message"), 10, 2000)
    if data.get("website"):
        abort(422, description="Invalid submission")
    try:
        proof = signer().loads(request.headers.get("X-Contact-Token", ""), max_age=1800)
    except (BadSignature, SignatureExpired):
        abort(403, description="Invalid form token")
    if proof.get("source") != bucket(source()) or time.time() - proof.get("time", 0) < current_app.config["CONTACT_MIN_AGE"]:
        abort(403, description="Invalid form timing")
    consume("contact-nonce", proof["nonce"], 1, 1800)
    consume("contact-source", source(), 3, 600)
    row = ContactMessage(name=name, reply_email=address, subject=subject, body=message)
    db.session.add(row)
    db.session.commit()
    return jsonify(status="accepted", receiptId=str(row.id)), 201
