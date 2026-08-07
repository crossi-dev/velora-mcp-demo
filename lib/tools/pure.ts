// lib/tools/pure.ts — the one Nivel-1 tool: runs for real.
// Real name/description/schema from velora-track3-repo/src/lib/mcp/server.ts
// (validate_cuit registration, ~L131-161).

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";
import { validateCuit } from "../shared/validate-cuit";

export const pureTools: DemoToolDef[] = [
  {
    name: "validate_cuit",
    title: "Validate CUIT/CUIL",
    description:
      "Validates an Argentine CUIT or CUIL number. Returns parsed components (prefix, body, " +
      "check digit), person type, and whether the check digit is mathematically correct. " +
      "Accepts any format: raw digits, hyphened (20-12345678-9), or spaced. " +
      "This tool runs the REAL check-digit algorithm — not a demo fixture.",
    inputSchema: {
      cuit: z.string().describe("CUIT/CUIL in any format (digits, hyphens, or spaces)."),
    },
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "pure",
    pureHandler: (args) => validateCuit(String(args.cuit ?? "")),
  },
];
