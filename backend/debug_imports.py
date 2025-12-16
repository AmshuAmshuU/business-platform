import sys
import os

# Add current directory to path
sys.path.append(os.getcwd())

try:
    print("Attempting to import app.main...")
    from app.main import app
    print("Successfully imported app.main")
except Exception as e:
    print(f"Failed to import app.main: {e}")
    import traceback
    traceback.print_exc()

try:
    print("Attempting to import tests.conftest...")
    from tests import conftest
    print("Successfully imported tests.conftest")
except Exception as e:
    print(f"Failed to import tests.conftest: {e}")
    import traceback
    traceback.print_exc()
