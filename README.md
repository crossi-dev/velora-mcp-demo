# velora-mcp-demo

A public MCP server with sample data that lets you try the tools of [Velora](https://somosvelora.com), an end-to-end commerce product for small shops in Argentina: catalog, sales, payments, invoicing, shipping and WhatsApp. No sign-up and no API key.

It runs at [tools.somosvelora.com](https://tools.somosvelora.com). Velora itself is in production at [somosvelora.com](https://somosvelora.com); this server never touches its data.

## Endpoints

| Path | Tools | What it has |
|---|---|---|
| `/api/mcp` | 50 | All the demo tools |
| `/api/mcp/public` | 22 | Only the tools that read or calculate |

Both use Streamable HTTP and need no authentication.

## Connect

**Claude Code** ([docs](https://code.claude.com/docs/en/mcp))

```bash
claude mcp add --transport http velora-demo https://tools.somosvelora.com/api/mcp
```

**Claude on the web or desktop** ([docs](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)): open Customize > Connectors, add a custom connector, paste `https://tools.somosvelora.com/api/mcp` and choose "No sign-in" if it asks. On Team and Enterprise plans an owner adds it.

**ChatGPT on the web** ([docs](https://developers.openai.com/api/docs/guides/developer-mode)): open Plugins, select the plus button and "Add custom MCP server". Paste the same URL, choose "No authentication" and create it as a plugin. Install it, then type `@` in a chat to select it. In a managed workspace this depends on your permissions.

**Gemini**, from a terminal:

```bash
# Antigravity CLI
agy mcp add --type http velora-demo https://tools.somosvelora.com/api/mcp

# Gemini CLI
gemini mcp add --transport http velora-demo https://tools.somosvelora.com/api/mcp
```

Docs: [Antigravity](https://antigravity.google/docs/ide-mcp), [Gemini CLI](https://geminicli.com/docs/tools/mcp-server.md). Since June 2026 Gemini CLI [needs a paid API key or an enterprise licence](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/). The Gemini web app also accepts [custom MCP servers](https://support.google.com/gemini/answer/17209137), for now only in the US and in English.

**Without a client**

```bash
curl -s https://tools.somosvelora.com/api/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "MCP-Protocol-Version: 2025-06-18" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"validate_cuit","arguments":{"cuit":"20-12345678-6"}}}'
```

Then ask for something like "is CUIT 20-12345678-6 valid?", "list the products in the catalog" or "issue an invoice". The last one is refused on purpose.

## How the tools behave

- **Pure** (1 tool): `validate_cuit` runs the check-digit calculation for Argentine tax IDs on the number you send. It checks the arithmetic, not whether the ID was ever issued.
- **Read** (21 tools): return a fixed, fictional shop called "Almacén Demo SRL". The answer is the same whatever you ask for, and it always carries `_demo: true` and a `[DEMO]` banner. The `open_*` tools return data only; this demo does not include their visual widgets.
- **Refuse** (28 tools): anything that would issue an invoice, move money, send a message or write a record returns `isError: true` with an explanation. It never makes up an invoice authorization code, a payment ID or a tracking number.

## Relation to the production server

Tool names, titles, annotations and parameter names come from Velora's MCP server as published in [velora-track3](https://github.com/crossi-dev/velora-track3/tree/main/src/lib/mcp). Descriptions are shortened. The production server has moved on since then: it registers 62 tools, and the full set requires authentication. [velora-mcp](https://github.com/crossi-dev/velora-mcp) documents it.

## Code

Next.js App Router, [`mcp-handler`](https://github.com/vercel/mcp-handler), `@modelcontextprotocol/server` and Zod, hosted on Vercel. Built with Claude Code.

- `app/api/mcp/`: the two endpoints
- `lib/tools/`: tool definitions, one file per area
- `lib/shared/register.ts`: applies the three behaviours above
- `lib/shared/validate-cuit.ts`: the check-digit calculation

```bash
npm install
npm run dev     # http://localhost:3000/api/mcp
npm test        # Node 22.15 or newer
npm run typecheck
```

The tests cover the tax ID calculation, the tool counts above, and that every tool that should refuse does.

## Licence

No licence has been chosen yet. The code is public to read.
