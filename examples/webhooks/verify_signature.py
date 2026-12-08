"""Verify a Freelvy webhook (Standard Webhooks scheme), Python 3.9+, standard library only."""
import base64
import hashlib
import hmac
import time


def verify_freelvy_webhook(secret, webhook_id, timestamp, signature, body: bytes, tolerance_seconds=300):
    if abs(time.time() - int(timestamp)) > tolerance_seconds:
        return False
    key = base64.b64decode(secret.removeprefix("whsec_"))
    expected = base64.b64encode(hmac.new(key, f"{webhook_id}.{timestamp}.".encode() + body, hashlib.sha256).digest()).decode()
    return any(part.startswith("v1,") and hmac.compare_digest(part[3:], expected) for part in signature.split(" "))
