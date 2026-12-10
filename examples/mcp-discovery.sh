#!/usr/bin/env bash
set -euo pipefail
# Fetch live MCP Server Card
curl -sS https://freeimagetovideo.ai/.well-known/mcp/server-card.json | head -c 400
echo ""
# Call Streamable HTTP MCP tools/list
curl -sS -X POST https://freeimagetovideo.ai/api/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' | head -c 400
echo ""
