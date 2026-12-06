"""Production configuration contracts; network/DDL-free apart from isolated fixtures."""
import pytest
from app import create_app
from app.config import exact_origin, migration_url, require_database_tls
from app.security.guards import origin_allowed, source


@pytest.fixture()
def hosted_env(monkeypatch):
    values = {'VERCEL':'1', 'VERCEL_ENV':'production', 'VERCEL_URL':'portfolio-hash.example.test',
              'VERCEL_BRANCH_URL':'portfolio-branch.example.test',
              'VERCEL_PROJECT_PRODUCTION_URL':'portfolio.example.test',
              'DATABASE_URL':'postgresql+psycopg://unit:unit@ep-test-pooler.example.test/neondb?sslmode=require',
              'SECRET_KEY':'synthetic-production-configuration-test-key'}
    for name in ('FLASK_ENV','FRONTEND_ORIGIN','ADMIN_ORIGIN'):
        monkeypatch.delenv(name, raising=False)
    for name,value in values.items():monkeypatch.setenv(name,value)


def test_vercel_entrypoint_defaults_to_secure_production_without_database_writes(hosted_env):
    app=create_app()
    assert app.config['ENVIRONMENT']=='production'
    assert app.config['FRONTEND_ORIGIN']=='https://portfolio.example.test'
    assert app.config['ADMIN_ORIGIN']==app.config['FRONTEND_ORIGIN']
    response=app.test_client().get('/api/v1/auth/csrf',base_url='https://portfolio.example.test')
    cookie=response.headers['Set-Cookie']
    assert 'Secure' in cookie and 'HttpOnly' in cookie and 'SameSite=Lax' in cookie
    assert response.headers['Cache-Control']=='no-store'
    assert response.headers['Strict-Transport-Security']=='max-age=31536000'
    with app.test_request_context(headers={'Origin':'https://attacker.test','Host':'attacker.test','X-Forwarded-Host':'attacker.test'}):
        assert not origin_allowed('ADMIN')
    with app.test_request_context(headers={'Origin':'https://portfolio-hash.example.test'}):
        assert origin_allowed('ADMIN')


@pytest.mark.parametrize('mode',['development','testing'])
def test_hosted_vercel_rejects_insecure_mode(hosted_env,monkeypatch,mode):
    monkeypatch.setenv('FLASK_ENV',mode)
    with pytest.raises(RuntimeError,match='require FLASK_ENV=production'):create_app()


def test_preview_origin_is_derived_from_platform_not_production_alias(hosted_env,monkeypatch):
    monkeypatch.setenv('VERCEL_ENV','preview')
    app=create_app()
    assert app.config['FRONTEND_ORIGIN']=='https://portfolio-hash.example.test'
    assert 'https://portfolio.example.test' not in app.config['VERCEL_ORIGINS']
    assert app.config['SESSION_COOKIE_SECURE']


@pytest.mark.parametrize('value',['https://*.example.test','https://example.test/path',
    'https://example.test?query=yes','https://user:pass@example.test','http://example.test','https://example.test#fragment'])
def test_invalid_production_origins_rejected(value):
    with pytest.raises(RuntimeError):exact_origin(value,True)


def test_tls_validation_checks_query_not_password():
    with pytest.raises(RuntimeError):
        require_database_tls('postgresql+psycopg://unit:sslmode=require@example.test/neondb?sslmode=disable')
    require_database_tls('postgresql+psycopg://unit:unit@example.test/neondb?sslmode=verify-full')


def test_migrations_require_matching_direct_tls_target(monkeypatch):
    runtime='postgresql+psycopg://unit:unit@ep-test-pooler.example.test/neondb?sslmode=require'
    monkeypatch.delenv('DATABASE_URL_UNPOOLED',raising=False)
    with pytest.raises(RuntimeError,match='require DATABASE_URL_UNPOOLED'):migration_url(runtime,production=True)
    monkeypatch.setenv('DATABASE_URL_UNPOOLED',runtime)
    with pytest.raises(RuntimeError,match='direct, non-pooled'):migration_url(runtime,production=True)
    wrong=runtime.replace('ep-test-pooler','ep-other')
    monkeypatch.setenv('DATABASE_URL_UNPOOLED',wrong)
    with pytest.raises(RuntimeError,match='same database and Neon branch'):migration_url(runtime,production=True)
    direct=runtime.replace('ep-test-pooler','ep-test')
    monkeypatch.setenv('DATABASE_URL_UNPOOLED',direct)
    assert migration_url(runtime,production=True)==direct
    assert migration_url('local-test-url',testing=True)=='local-test-url'


def test_proxy_headers_only_used_on_hosted_vercel(app):
    with app.test_request_context(headers={'X-Vercel-Forwarded-For':'203.0.113.8'},environ_base={'REMOTE_ADDR':'127.0.0.1'}):
        assert source()=='127.0.0.1'
        app.config['TRUST_VERCEL_PROXY']=True
        assert source()=='203.0.113.8'
    with app.test_request_context(headers={'X-Vercel-Forwarded-For':'spoof, 203.0.113.8'},environ_base={'REMOTE_ADDR':'127.0.0.1'}):
        assert source()=='127.0.0.1'


def test_preview_alias_origin_keeps_csrf_gate_and_private_endpoint_protection(app,client):
    origin='https://portfolio-preview.example.test'
    app.config['VERCEL_ORIGINS']=(origin,)
    token=client.get('/api/v1/auth/csrf').json['csrfToken']
    body={'email':'test@example.com','password':'Isolated-Test-Password-2026'}
    assert client.post('/api/v1/auth/login',json=body,headers={'Origin':origin}).status_code==403
    login=client.post('/api/v1/auth/login',json=body,headers={'Origin':origin,'X-CSRF-Token':token})
    assert login.status_code==200
    assert login.headers['Access-Control-Allow-Origin']==origin
    assert client.post('/api/v1/admin/content',json={},headers={'Origin':'https://attacker.test','X-CSRF-Token':login.json['csrfToken']}).status_code==403
    assert client.post('/api/v1/auth/logout',headers={'Origin':origin,'X-CSRF-Token':login.json['csrfToken']}).status_code==204
    assert client.get('/api/v1/admin/content').status_code==401


def test_operator_check_is_read_only_and_rejects_unprepared_content(app):
    from app.extensions import db
    from app.models import ContentItem
    runner=app.test_cli_runner()
    with app.app_context():
        before=db.session.scalar(db.select(db.func.count()).select_from(ContentItem))
    assert runner.invoke(args=['check-deployment']).exit_code==0
    assert runner.invoke(args=['check-deployment','--ready']).exit_code!=0
    with app.app_context():
        assert db.session.scalar(db.select(db.func.count()).select_from(ContentItem))==before
