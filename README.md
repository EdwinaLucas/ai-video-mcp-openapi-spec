# AI Video MCP & OpenAPI 3.1 Discovery Specification

Free image to video AI with no daily cap: start with no sign-up, keep going on a free account. Every video comes with sound and no watermark.

Machine-readable OpenAPI 3.1 specification (`schemas/openapi.json`) and zero-dependency reference clients (Node.js, Python 3 stdlib, and `curl`) for integrating with the live Streamable HTTP Model Context Protocol (MCP) endpoints on [Free Image to Video](https://freeimagetovideo.ai/).

## Included Artifacts

- **`schemas/openapi.json`** — OpenAPI 3.1.0 contract covering `/.well-known/mcp/server-card.json`, `POST /api/mcp`, and `/llms.txt`.
- **`examples/mcp-client.mjs`** — Zero-dependency Node.js 18+ `fetch` discovery client.
- **`examples/mcp-client.py`** — Zero-dependency Python 3 `urllib` discovery client.
- **`examples/mcp-discovery.sh`** — Copy-paste `curl` commands for quick endpoint inspection.
- **`test/spec.test.mjs`** — Offline schema assertions plus live unauthenticated `tools/list` smoke test.

## Verify Locally

```bash
# Run offline schema checks + live unauthenticated MCP discovery smoke test
node --test

# Inspect live server card and tools with Node.js
node examples/mcp-client.mjs

# Or with Python 3 stdlib (zero pip packages required)
python3 examples/mcp-client.py
```

## Related Open Ecosystem

- **Web Studio**: [Free Image to Video](https://freeimagetovideo.ai/)
- **MCP Server & Agent Skill (Claude Code, Cursor, Gemini CLI)**: [EdwinaLucas/freeimagetovideo-mcp-skill](https://github.com/EdwinaLucas/freeimagetovideo-mcp-skill)
- **Interactive Prompt Workbench & CLI**: [EdwinaLucas/photo-to-video-prompt-workbench](https://github.com/EdwinaLucas/photo-to-video-prompt-workbench)
- **Open 30-Prompt Benchmark Datasets (CC BY 4.0)**: [Kaggle](https://www.kaggle.com/datasets/freeimagetovideo/free-image-to-video-motion-audio-prompts) · [Harvard Dataverse](https://dataverse.harvard.edu/dataverse/freeimagetovideo)
- **Browser Prompt Helper Userscript**: [ScriptCat](https://scriptcat.org/en/script-show-page/9535)
- **Creator & Community Profiles**: [Bio Site](https://bio.site/freeimagetovideo) · [Open Collective](https://opencollective.com/free-image-to-video) · [Postman API Network](https://www.postman.com/freeimagetovideo-ai/free-image-to-video-mcp-api/overview)
- **Walkthrough Video**: [YouTube](https://www.youtube.com/watch?v=EKEEYOq1dC4)

## License

MIT
