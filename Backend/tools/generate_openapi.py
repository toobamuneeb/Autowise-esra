
import json, sys
from app.main import app

def main(path: str = "openapi.json"):
    with open(path, "w") as f:
        json.dump(app.openapi(), f, indent=2)
    print(f"Wrote {path}")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "openapi.json")
