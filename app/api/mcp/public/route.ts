// app/api/mcp/public/route.ts — the "safe" Velora MCP demo endpoint: only
// tools with NO side effect in production (pure + read levels), matching
// the URL already printed in the latam-tools repo/README
// (tools.somosvelora.com/api/mcp/public). Same mcp-handler 2.x API as
// ../route.ts — see that file's header comment for the version note.

import { createMcpHandler } from "mcp-handler";
import { registerPublicSafeDemoTools } from "@/lib/demo-tools";

const handler = createMcpHandler(
  (server) => {
    registerPublicSafeDemoTools(server);
  },
  {
    serverInfo: { name: "velora-mcp-demo-public", version: "1.0.0" },
    instructions:
      "DEMO MODE — public read-only subset of the Velora MCP toolkit. Every tool here is " +
      "either real deterministic logic (validate_cuit) or a read against a fixed, fictional " +
      "dataset ('Almacén Demo SRL'), labeled [DEMO] with _demo: true. No tool in this endpoint " +
      "writes, charges, invoices, or sends a message. For the full tool surface (including the " +
      "money/fiscal/messaging tools, which honestly refuse to execute here) use /api/mcp instead.",
  },
);

export { handler as GET, handler as POST };
