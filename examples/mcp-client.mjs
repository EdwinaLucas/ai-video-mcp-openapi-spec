#!/usr/bin/env node
// Zero-dependency Node.js 18+ MCP discovery client for Free Image to Video
export async function fetchServerCard(baseUrl = "https://freeimagetovideo.ai") {
  const res = await fetch(`${baseUrl}/.well-known/mcp/server-card.json`, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function listMcpTools(baseUrl = "https://freeimagetovideo.ai") {
  const res = await fetch(`${baseUrl}/api/mcp`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const card = await fetchServerCard();
  const tools = await listMcpTools();
  console.log(JSON.stringify({ server: card.serverInfo, toolCount: tools.result?.tools?.length, tools: tools.result?.tools?.map(t => t.name) }, null, 2));
}
