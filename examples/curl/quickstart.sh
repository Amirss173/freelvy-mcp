#!/usr/bin/env bash
# Freelvy API quickstart. Use a test key first (flv_test_...): example data, no credit spent, nothing sent.
set -euo pipefail
: "${FREELVY_API_KEY:?Set FREELVY_API_KEY (Settings > API and connections)}"
API=https://app.freelvy.com/api/v1

# 1. Balance and key limits. The cost of every call is in the Freelvy-Credits-Spent header.
curl -sS -D - "$API/account" -H "Authorization: Bearer $FREELVY_API_KEY" -o account.json
cat account.json

# 2. Build a list (a job): 20 plumbers in Lyon from the maps source.
JOB=$(curl -sS "$API/lists" -H "Authorization: Bearer $FREELVY_API_KEY" -H "Content-Type: application/json" \
  -H "Idempotency-Key: quickstart-$(date +%s)" \
  -d '{"source":"googleMaps","name":"Plumbers in Lyon","count":20,"filters":{"query":"plumber","location":"Lyon, France"}}')
echo "$JOB"
JOB_ID=$(echo "$JOB" | sed -E 's/.*"id":"([^"]+)".*/\1/')

# 3. Poll the job until it is done.
until curl -sS "$API/jobs/$JOB_ID" -H "Authorization: Bearer $FREELVY_API_KEY" | grep -qE '"status":"(succeeded|failed)"'; do sleep 3; done
curl -sS "$API/jobs/$JOB_ID" -H "Authorization: Bearer $FREELVY_API_KEY"
