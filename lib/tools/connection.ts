// lib/tools/connection.ts — real name/description/schema from
// velora-track3-repo/src/lib/mcp/connection-tools.ts. Read-only in
// production — served as a canned read here.

import type { DemoToolDef } from "../shared/types";
import { DEMO_INTEGRATIONS } from "../shared/fixtures";

export const connectionTools: DemoToolDef[] = [
  {
    name: "connection_status",
    title: "Connection status",
    description:
      "Returns the BYOA (Bring Your Own Account) integration readiness for the authenticated " +
      "business — what is connected and how to connect what is missing. Read-only.",
    inputSchema: {},
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: { integrations: DEMO_INTEGRATIONS },
  },
];
