// app/llms.txt/route.ts — llms.txt for this MCP demo server.
//
// Standard: llmstxt.org (Jeremy Howard, Sept 2024). Required structure:
//   - H1 (site/project name) — only mandatory element
//   - Blockquote summary
//   - Optional prose + H2 sections with Markdown link lists
//
// Why this exists: agents.somosvelora.com/api/mcp (a separate, private
// production service) sends every 401 with
//   Link: <https://tools.somosvelora.com/llms.txt>; rel="describedby"
// (RFC 9728 discovery convention) — but this site (velora-mcp-demo, Vercel)
// is what actually answers at tools.somosvelora.com, and it had no
// /llms.txt route, so that discovery link 404'd. This route makes it
// resolve to real content describing what's actually served here.
//
// Tool counts below are read live from lib/demo-tools.ts (ALL_DEMO_TOOLS /
// PUBLIC_SAFE_TOOLS), same source app/page.tsx renders — never hand-typed,
// so this can't drift out of sync with the registered tool set.

import { NextResponse } from "next/server";
import { ALL_DEMO_TOOLS, PUBLIC_SAFE_TOOLS } from "@/lib/demo-tools";

const CACHE_HEADERS = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
};

export function GET(): NextResponse {
  const total = ALL_DEMO_TOOLS.length;
  const publicCount = PUBLIC_SAFE_TOOLS.length;
  const refuseCount = total - publicCount;

  const body = `# Velora MCP — public demo

> Free, always-on public demo of Velora's agentic-commerce MCP toolkit, hosted on Vercel
> Hobby. This is a public demo with sample data, **not** the production server — the production
> app runs at https://somosvelora.com. Nothing here touches real business data. Streamable HTTP transport, no
> auth required.

## Endpoints

- \`/api/mcp\` — full tool surface (${total} tools; names and parameters come from Velora's MCP server).
- \`/api/mcp/public\` — read-only subset with zero side effects (${publicCount} tools).

## How each tool behaves

- **Pure** — \`validate_cuit\` runs the real Argentine AFIP/ARCA check-digit algorithm for
  real, against whatever CUIT/CUIL you send it.
- **Read** — tools that only look something up return a fixed, fictional dataset
  ("Almacén Demo SRL"). Every response carries \`_demo: true\` and a \`[DEMO]\` banner.
- **Refuse** — the ${refuseCount} tools that would emit a real invoice, move real money, send a
  real WhatsApp message, or write a real database row return \`isError: true\` with an honest
  explanation instead of a fabricated result. Tool names and parameters come from Velora's MCP
  server, descriptions are shortened, and execution is disabled here.

## Documentation

- [Source](https://github.com/crossi-dev/velora-mcp-demo)
- [Landing page with a live request/response example](https://tools.somosvelora.com/)
`;

  return new NextResponse(body, { status: 200, headers: CACHE_HEADERS });
}
