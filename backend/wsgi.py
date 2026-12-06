from app import create_app

# Vercel loads this WSGI application. No migrations, seeds or admin creation on import.
app = create_app()
