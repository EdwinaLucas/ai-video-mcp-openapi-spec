import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fetchServerCard, listMcpTools } from "../examples/mcp-client.mjs";

test("OpenAPI 3.1 schema defines required discovery paths", () => {
  const spec = JSON.parse(readFileSync(new URL("../schemas/openapi.json", import.meta.url), "utf8"));
  assert.equal(spec.openapi, "3.1.0");
  assert.ok(spec.paths["/.well-known/mcp/server-card.json"]);
  assert.ok(spec.paths["/api/mcp"]);
  assert.ok(spec.paths["/llms.txt"]);
});

test("live MCP discovery returns server card and tools", async () => {
  const card = await fetchServerCard();
  assert.equal(card.serverInfo.name, "freeimagetovideo-mcp");
  const tools = await listMcpTools();
  const names = tools.result.tools.map(t => t.name);
  assert.ok(names.includes("generate_video"));
  assert.ok(names.includes("check_status"));
});
