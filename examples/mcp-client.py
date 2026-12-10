#!/usr/bin/env python3
"""Zero-dependency Python 3 stdlib MCP discovery client for Free Image to Video."""
import json
import urllib.request

BASE = "https://freeimagetovideo.ai"

def fetch_server_card():
    req = urllib.request.Request(f"{BASE}/.well-known/mcp/server-card.json", headers={"Accept": "application/json", "User-Agent": "freeimagetovideo-mcp-client/1.0"})
    with urllib.request.urlopen(req, timeout=15) as r:
        return json.loads(r.read().decode("utf-8"))

def list_mcp_tools():
    payload = json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/list", "params": {}}).encode("utf-8")
    req = urllib.request.Request(
        f"{BASE}/api/mcp",
        data=payload,
        headers={"Content-Type": "application/json", "Accept": "application/json, text/event-stream", "User-Agent": "freeimagetovideo-mcp-client/1.0"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=15) as r:
        return json.loads(r.read().decode("utf-8"))

if __name__ == "__main__":
    card = fetch_server_card()
    tools = list_mcp_tools()
    print(json.dumps({"server": card.get("serverInfo"), "tools": [t["name"] for t in tools.get("result", {}).get("tools", [])]}, indent=2))
