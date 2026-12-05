import json
import os
import secrets
from datetime import timedelta
from pathlib import Path
import click
from flask import abort
from werkzeug.security import generate_password_hash
from ..extensions import db
from ..models import ContentItem, Translation, Administrator, ContactMessage, RateLimit, now
from ..schemas.validation import email, password

SECTION_KIND={"home":"profile","about":"about","education":"education","courses":"subject","skills":"skill",
    "activities":"activity","achievements":"achievement","interests":"interest","future":"future","privacy":"privacy","contact":"social_link"}


def seed_content(publish=False):
    root=Path(__file__).resolve().parents[3]/"content"
    catalogs={lang:json.loads((root/(lang+".json")).read_text()) for lang in ("en","kk","ru","nl")}
    count=0
    for original in catalogs["en"]["records"]:
        if original["source"] not in ("owner","policy_draft") or not original.get("text") or original["status"]=="needs_confirmation":
            continue
        if original["section"]=="contact":continue
        slug=original["id"].lower()
        kind="about" if slug=="home-02" else SECTION_KIND[original["section"]]
        row=db.session.execute(db.select(ContentItem).filter_by(kind=kind,slug=slug)).scalar_one_or_none()
        # Existing human edits/publication state are never overwritten.
        if row:continue
        variants={lang:next((r for r in cat["records"] if r["id"]==original["id"]),None) for lang,cat in catalogs.items()}
        complete=all(v and v.get("text") for v in variants.values())
        row=ContentItem(kind=kind,slug=slug,status="published" if publish and complete else "draft",
            sort_order=count,semester=original.get("semester"),category=original.get("category"),
            skill_evidence=original.get("evidence_level"))
        for lang,value in variants.items():
            if value and value.get("text"):
                content=value["text"]
                if kind=="privacy":
                    additions={
                      "en":"The form also collects a subject (1–120 characters).",
                      "kk":"Нысан тақырыпты да жинайды (1–120 таңба).",
                      "ru":"Форма также собирает тему обращения (1–120 символов).",
                      "nl":"Het formulier vraagt ook om een onderwerp (1–120 tekens)."}
                    content += " "+additions[lang]
                row.translations.append(Translation(locale=lang,title=content[:500],body=content))
        db.session.add(row)
        count+=1
    db.session.commit()
    return count


def register_commands(app):
    @app.cli.command("seed")
    @click.option("--publish-owner-content",is_flag=True,help="Explicitly publish the supplied owner facts, without inferred skills.")
    def seed(publish_owner_content):
        click.echo(f"Inserted {seed_content(publish_owner_content)} missing records; existing edits preserved.")

    @app.cli.command("create-admin")
    @click.option("--email", "address",default=lambda:os.environ.get("ADMIN_EMAIL"),prompt=True)
    @click.password_option(confirmation_prompt=True)
    def create_admin(address,password):
        address=email(address).lower()
        from ..schemas.validation import password as validate_password
        validate_password(password)
        if db.session.execute(db.select(Administrator).filter_by(username_normalized=address)).scalar_one_or_none():
            raise click.ClickException("Administrator already exists")
        db.session.add(Administrator(username_normalized=address,password_hash=generate_password_hash(password,method="scrypt")))
        db.session.commit()
        click.echo("Administrator created.")

    @app.cli.command("cleanup")
    def cleanup():
        messages=db.session.execute(db.delete(ContactMessage).where(ContactMessage.received_at < now()-timedelta(days=90))).rowcount
        buckets=db.session.execute(db.delete(RateLimit).where(RateLimit.expires_at < now())).rowcount
        db.session.commit()
        click.echo(f"Expired messages removed: {messages}; expired buckets removed: {buckets}")
