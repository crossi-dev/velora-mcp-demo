// lib/tools/ventas.ts — real names/descriptions/schemas from
// velora-track3-repo/src/lib/mcp/ventas-tools.ts. Both read-only in
// production (catalog browsing) — served as canned reads here.

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";
import { DEMO_PRODUCTS } from "../shared/fixtures";

export const ventasTools: DemoToolDef[] = [
  {
    name: "query_catalog",
    title: "Query catalog",
    description:
      "Lists active products in the business catalog. Returns products sorted by name, each " +
      "with id, name, price (ARS), costPrice, sku, stock quantity, and weightGrams.",
    inputSchema: {
      search: z.string().optional().describe("Optional name filter (case-insensitive substring match)."),
    },
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: { products: DEMO_PRODUCTS, total: DEMO_PRODUCTS.length },
  },
  {
    name: "open_catalog_selector",
    title: "Open catalog selector",
    description:
      "Opens the catalog selector — a graphical product picker (MCP Apps widget) that shows " +
      "active products with prices (ARS) and stock. Side-effect-free (no sale, no charge).",
    inputSchema: {
      search: z.string().optional().describe("Optional name filter (case-insensitive substring match)."),
    },
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: { products: DEMO_PRODUCTS, total: DEMO_PRODUCTS.length },
  },
];
