// app/api/mcp/route.ts — main Velora MCP demo endpoint.
// mcp-handler 2.x API (VERIFIED: https://github.com/vercel/mcp-handler
// README.md + docs/ADVANCED.md, checked 2026-08-07 against the installed
// mcp-handler@2.1.0 / @modelcontextprotocol/server@2 versions). There is no
// `basePath` option in 2.x — the route is served exactly where this file is
// mounted, so this handler lives at /api/mcp with no extra config.

import { createMcpHandler } from "mcp-handler";
import { registerAllDemoTools } from "@/lib/demo-tools";

const handler = createMcpHandler(
  (server) => {
    registerAllDemoTools(server);
  },
  {
    serverInfo: { name: "velora-mcp-demo", version: "1.0.0" },
    instructions:
      "DEMO MODE — this is a free, public, always-on demo of the Velora MCP toolkit, not the " +
      "production server, which runs at https://somosvelora.com/api/mcp and requires authentication. Pure tools (validate_cuit) run real logic. " +
      "Read tools return a fixed, fictional dataset ('Almacén Demo SRL'), always labeled " +
      "[DEMO] with _demo: true in the JSON text body — never confuse this for real business data. " +
      "Tools with a real side effect in production (fiscal emission, payments, WhatsApp sends, " +
      "database writes) refuse to execute here and return isError: true with an honest " +
      "explanation instead of a fabricated result. Tool names and parameters come from Velora's MCP " +
      "server; descriptions are shortened. See https://github.com/crossi-dev/velora-mcp-demo for source.",
  },
);

// Minimal CORS preflight support for browser-based MCP clients calling this
// endpoint directly from a foreign origin. Server-to-server clients (Claude
// Desktop, Claude Code) don't send a preflight, so this only unblocks the
// browser case.
function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers":
        "Content-Type, Accept, MCP-Protocol-Version, mcp-session-id",
      "Access-Control-Max-Age": "86400",
    },
  });
}

export { handler as GET, handler as POST, OPTIONS };
