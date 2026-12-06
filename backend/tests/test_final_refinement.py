from app.extensions import db
from app.models import ContentItem, Media, ContentMedia
from app.services.seed import seed_content
from app.services.final_refinement import apply_final_refinement


def test_reviewed_photos_locales_privacy_and_preserved_edits(app, client):
    with app.app_context():
        seed_content(True)
        assert apply_final_refinement() == 19
        assert apply_final_refinement() == 0
        assert db.session.scalar(db.select(db.func.count()).select_from(Media)) == 12
        assert db.session.scalar(db.select(db.func.count()).select_from(ContentMedia)) == 12
        interest = db.session.scalar(db.select(ContentItem).filter_by(slug='int-01'))
        interest.translations[0].body = 'Later owner edit'
        interest.status = 'draft'
        image = db.session.scalar(db.select(Media).where(Media.storage_key.endswith('university-recognition.webp')))
        image.review_status = 'pending'
        db.session.commit()
        assert apply_final_refinement() == 0
        assert interest.translations[0].body == 'Later owner edit'
        assert interest.status == 'draft'
    for locale in ('en', 'kk', 'ru', 'nl'):
        data = client.get('/api/v1/content?locale=' + locale).json
        assert data['profile_photo']['source'].endswith('portrait.webp')
        assert data['profile_photo']['width'] == 960
        assert data['profile_photo']['alt']
        assert not any(r['id'] == 'INT-01' for r in data['records'])
        award = next(r for r in data['records'] if r['id'] == 'ACH-01')
        assert award['media'] == []
        assert 'IMG_8582' not in str(data)
        goal = next(r for r in data['records'] if r['id'] == 'FUT-01')
        assert 'Go' in goal['text'] and 'Booking.com' in goal['text']
        assert len(goal['media']) == 2


def test_media_edits_require_auth_csrf_and_keep_four_translations(app, admin):
    client, headers = admin
    with app.app_context():
        seed_content(True)
        apply_final_refinement()
    asset = client.get('/api/v1/admin/media').json[0]
    path = '/api/v1/admin/media/' + str(asset['id'])
    assert client.put(path, json=asset).status_code == 403
    asset['translations']['nl']['caption'] = 'Aangepast bijschrift'
    assert client.put(path, json=asset, headers=headers).status_code == 200
    saved = client.get('/api/v1/admin/media').json[0]
    assert saved['translations']['nl']['caption'] == 'Aangepast bijschrift'
    assert len(saved['translations']) == 4
    incomplete = {**asset, 'translations': {'en': asset['translations']['en']}}
    assert client.put(path, json=incomplete, headers=headers).status_code == 422
    assert len(client.get('/api/v1/admin/media').json[0]['translations']) == 4
    client.post('/api/v1/auth/logout', headers=headers)
    assert client.put(path, json=asset, headers=headers).status_code == 401
