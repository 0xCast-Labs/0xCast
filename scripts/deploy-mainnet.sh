#!/usr/bin/env bash
set -euo pipefail

read -r -p "Deploy to MAINNET. Type YES to continue: " CONFIRM
if [[ "${CONFIRM}" != "YES" ]]; then
  echo "Aborted."
  exit 1
fi

echo "Deploy scaffold for mainnet. Fill in deployment invocations for each contract."
