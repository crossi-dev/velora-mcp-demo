// lib/shared/types.ts — shared type for every demo tool definition.
//
// Three honesty levels (see project note 63-Endpoint-MCP-Demo.md):
//   "pure"    — deterministic logic with no I/O. Runs for real against the
//               caller's input (e.g. validate_cuit's AFIP check-digit math).
//   "read"    — read-only tools against a fixed, fictional dataset
//               ("Almacén Demo SRL"). Every response is labeled [DEMO] and
//               carries _demo: true in its structured content.
//   "refuse"  — tools with a real side effect in production (fiscal, money,
//               messaging, writes). The demo NEVER simulates these: it
//               returns isError: true with an honest explanation instead of
//               a fabricated CAE, payment id, or tracking number.
//
// Every name, title, description skeleton, and inputSchema shape below is
// copied/trimmed from the real, currently-registered tools in
// velora-track3-repo/src/lib/mcp/*.ts (verified against source, not
// invented) — see the per-pack files in ./lib/tools for provenance notes
// on each pack.

import type { z } from "zod";

export type DemoLevel = "pure" | "read" | "refuse";

export interface ToolAnnotations {
  readOnlyHint?: boolean;
  idempotentHint?: boolean;
  destructiveHint?: boolean;
  openWorldHint?: boolean;
}

export interface DemoToolDef {
  /** Real tool name from the production MCP server. */
  name: string;
  title: string;
  /** Real description (trimmed). "refuse"-level tools get a "[demo: deshabilitada]" prefix at registration time. */
  description: string;
  /** Zod raw shape (field: schema pairs) — wrapped in z.object() at registration time. */
  inputSchema: Record<string, z.ZodTypeAny>;
  annotations?: ToolAnnotations;
  level: DemoLevel;
  /** "pure" only: real handler that computes a result from args. */
  pureHandler?: (args: Record<string, unknown>) => unknown;
  /** "read" only: canned fixture returned as-is (wrapped with the [DEMO] banner + _demo:true). */
  fixture?: unknown;
}
