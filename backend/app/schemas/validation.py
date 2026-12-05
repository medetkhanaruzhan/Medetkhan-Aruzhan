import re
from urllib.parse import urlsplit
from flask import abort

LOCALES = ("en", "kk", "ru", "nl")
KINDS = ("profile", "about", "interest", "future", "privacy", "education", "subject", "project", "skill", "achievement", "activity", "social_link")


def text(value, minimum=0, maximum=20000):
    if not isinstance(value, str) or not minimum <= len(value.strip()) <= maximum or "\x00" in value:
        abort(422, description="Invalid text field")
    return value.strip()


def integer(value, minimum=0, maximum=1000000):
    if type(value) is not int or not minimum <= value <= maximum:
        abort(422, description="Invalid number")
    return value


def url(value, media=False):
    if value in (None, ""):
        return None
    value = text(value, 1, 2000)
    if media and re.fullmatch(r"/images/[\w/-]+\.(jpg|jpeg|png|webp|avif)", value, re.I):
        return value
    parsed = urlsplit(value)
    if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password or any(c.isspace() for c in value):
        abort(422, description="HTTPS URL required")
    if media and not re.search(r"\.(jpg|jpeg|png|webp|avif)$", parsed.path, re.I):
        abort(422, description="Image reference required")
    return value


def email(value):
    value = text(value, 3, 254)
    if not re.fullmatch(r"[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+", value):
        abort(422, description="Invalid email")
    return value


def password(value):
    value = text(value, 12, 128)
    return value
