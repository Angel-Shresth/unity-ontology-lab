"""Sign in to NVIDIA auto-ontology as the bootstrap admin, mint an API token, and turn on semantic compilation.

Reads the admin email/password from ext/.env (written by us, git-ignored). Saves the token to
platforms/nvidia/nv_api.key (git-ignored by *.key). Prints no secret.
Run from ontology-lab once the stack is up:
  .venv/Scripts/python platforms/nvidia/setup_api.py            # token + compilation on
  .venv/Scripts/python platforms/nvidia/setup_api.py --status   # compilation status only
  .venv/Scripts/python platforms/nvidia/setup_api.py --reset    # rebuild the semantic layer after a data change
"""
import json
import sys
import urllib.request
from http.cookiejar import CookieJar
from pathlib import Path

HERE = Path(__file__).resolve().parent
APP = "http://localhost:3010"
TOKEN_FILE = HERE / "nv_api.key"


def env() -> dict:
    out = {}
    for line in (HERE / "ext/.env").read_text(encoding="utf-8").splitlines():
        if "=" in line and not line.lstrip().startswith("#"):
            k, v = line.split("=", 1)
            out[k.strip()] = v.strip()
    return out


def call(opener, method: str, path: str, body: dict | None = None, token: str | None = None) -> dict:
    req = urllib.request.Request(APP + path, method=method, data=json.dumps(body).encode() if body is not None else None,
                                 headers={"Content-Type": "application/json", "Origin": APP,
                                          **({"x-api-key": token} if token else {})})
    with opener.open(req, timeout=60) as r:
        text = r.read().decode("utf-8")
        return json.loads(text) if text else {}


def main() -> None:
    opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(CookieJar()))
    if "--reset" in sys.argv:  # after the data changed: delete and recompile the hospital database's semantic layer
        token = TOKEN_FILE.read_text().strip()
        print("reset:", call(opener, "POST", "/api/semantic-compilation/reset?database_name=hospital", token=token))
        return
    if "--status" in sys.argv:
        token = TOKEN_FILE.read_text().strip()
        print("compilation setting:", call(opener, "GET", "/api/configurations/semantic-compilation", token=token))
        print("semantic layer:", call(opener, "GET", "/api/semantic-compilation/status", token=token))
        return
    e = env()
    call(opener, "POST", "/api/auth/sign-in/email",
         {"email": e["AUTO_ONTOLOGY_ADMIN_EMAIL"], "password": e["AUTO_ONTOLOGY_ADMIN_PASSWORD"]})
    minted = call(opener, "POST", "/api/api-tokens", {"name": "ontology-lab eval", "expires_in_days": 30})
    token = minted.get("token") or minted.get("data", {}).get("token") or minted.get("key")
    if not token:
        sys.exit(f"no token in response; fields: {sorted(minted)}")
    TOKEN_FILE.write_text(token, encoding="utf-8")
    print("API token saved to", TOKEN_FILE.name)
    print("compilation:", call(opener, "PUT", "/api/configurations/semantic-compilation", {"enabled": True}, token=token))


if __name__ == "__main__":
    main()
