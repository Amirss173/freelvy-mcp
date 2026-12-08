"""Freelvy API quickstart (Python 3.9+, standard library only). Use a test key first (flv_test_...)."""
import json
import os
import time
import urllib.request
import uuid

API = "https://app.freelvy.com/api/v1"
KEY = os.environ["FREELVY_API_KEY"]


def call(method, path, body=None):
    headers = {"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"}
    if method == "POST":
        headers["Idempotency-Key"] = str(uuid.uuid4())
    req = urllib.request.Request(API + path, method=method, headers=headers, data=json.dumps(body).encode() if body else None)
    with urllib.request.urlopen(req) as res:
        print(f"{method} {path} -> cost {res.headers.get('freelvy-credits-spent')} credits, balance {res.headers.get('freelvy-credits-balance')}")
        return json.loads(res.read())


account = call("GET", "/account")
print("balance", account["balance"])
job = call("POST", "/lists", {"source": "googleMaps", "name": "Plumbers in Lyon", "count": 20, "filters": {"query": "plumber", "location": "Lyon, France"}})["job"]
while job["status"] in ("queued", "running"):
    time.sleep(3)
    r = call("GET", f"/jobs/{job['id']}")
    job = r.get("job", r)
print(job["status"], job.get("result") or job.get("error"))
