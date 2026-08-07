// lib/tools/reportes.ts — real name/description/schema from
// velora-track3-repo/src/lib/mcp/reportes-tools.ts. Read-only in
// production — served as a canned read here.

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";
import { DEMO_SALES_METRICS } from "../shared/fixtures";

export const reportesTools: DemoToolDef[] = [
  {
    name: "query_sales",
    title: "Query sales",
    description:
      "Queries sales metrics from the database: 'ventas_periodo', 'margen', " +
      "'ranking_productos', 'por_empleado', or 'historial_cliente'.",
    inputSchema: {
      metrica: z.enum(["ventas_periodo", "margen", "ranking_productos", "por_empleado", "historial_cliente"]).describe("Metric to query."),
      preset: z.enum(["hoy", "semana", "mes"]).optional().describe("Preset date range. Mutually exclusive with from/to."),
      from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe("Start date YYYY-MM-DD. Requires 'to'."),
      to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe("End date YYYY-MM-DD. Requires 'from'."),
      customer_name: z.string().min(1).optional().describe("Customer name or fragment. Only for historial_cliente."),
      limit: z.number().int().min(1).max(50).optional().default(10).describe("Max results (default 10, max 50)."),
    },
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: DEMO_SALES_METRICS,
  },
];
