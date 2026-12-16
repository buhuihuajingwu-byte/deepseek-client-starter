#!/usr/bin/env bash
set -euo pipefail

if [ -z "${YUNXI_API_KEY:-}" ]; then
  echo "❌ 请先设置环境变量：export YUNXI_API_KEY='sk-yx-你的密钥'"
  exit 1
fi

BASE_URL="${YUNXI_BASE_URL:-https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/v1}"

curl -sS "${BASE_URL%/}/chat/completions" \
  -H "Authorization: Bearer ${YUNXI_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek-v4.1-flash-1017",
    "messages": [
      {
        "role": "user",
        "content": "Explain quantum entanglement in one paragraph."
      }
    ],
    "temperature": 0.7
  }'
echo ""
