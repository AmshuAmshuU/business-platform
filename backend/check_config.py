import sys
from pathlib import Path

# Add the current directory to sys.path to make app importable
sys.path.append(str(Path(__file__).parent))

from app.core.config import settings

print(f"Project Name: '{settings.PROJECT_NAME}'")
print(f"Database URL from env: '{settings.DATABASE_URL}'")
print(f"Calculated URI: '{settings.SQLALCHEMY_DATABASE_URI}'")
print(f"Postgres Host: '{settings.POSTGRES_HOST}'")
print(f"Resolved Config DB: '{settings.POSTGRES_DB}'")
