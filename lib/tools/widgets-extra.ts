// lib/tools/widgets-extra.ts — the remaining read-only "open_*" MCP Apps
// widget render tools, real names/descriptions/(trimmed) schemas from
// velora-track3/src/lib/mcp/_lib/{sale-confirm,caja-status,onboarding,
// business-overview,shipment-prep}-render.ts. All side-effect-free in
// production (no mutation) — served as canned reads here.

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";
import { DEMO_CAJA_SESSION, DEMO_INTEGRATIONS, DEMO_PRODUCTS, DEMO_SHIPPING_OPTIONS } from "../shared/fixtures";

export const widgetsExtraTools: DemoToolDef[] = [
  {
    name: "open_sale_confirm",
    title: "Open sale confirmation",
    description:
      "Opens a VISUAL preview of a cash sale — resolved product names, unit prices, quantities, " +
      "and total — with a confirm button that fires register_sale. Read-only preview itself.",
    inputSchema: {
      items: z
        .array(z.object({ productId: z.string().min(1).describe("Product ID."), quantity: z.number().int().positive().describe("Units to sell.") }))
        .min(1)
        .max(500)
        .describe("Line items for the sale."),
      customerId: z.string().optional().describe("Optional customer ID (omit for anonymous sales)."),
      customerName: z.string().optional().describe("Optional customer name."),
    },
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: { items: DEMO_PRODUCTS.slice(0, 1).map((p) => ({ productId: p.id, name: p.name, quantity: 1, unitPrice: p.price })), total: DEMO_PRODUCTS[0].price },
  },
  {
    name: "open_caja_status",
    title: "Open caja status",
    description: "Opens a visual widget showing the current shift state and action buttons. Read-only here.",
    inputSchema: {},
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: DEMO_CAJA_SESSION,
  },
  {
    name: "open_onboarding",
    title: "Open onboarding hub",
    description: "Opens a graphical onboarding hub showing integration status and connect links. Read-only.",
    inputSchema: {},
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: { integrations: DEMO_INTEGRATIONS },
  },
  {
    name: "open_business_overview",
    title: "Open business overview",
    description:
      "ONE widget, two display modes: inline snapshot by default, fullscreen tabs (Cliente 360, " +
      "Cerrar el día, Reposición de stock, Dashboard de ventas) on demand. Aggregates caja, " +
      "payments, ventas, reportes, supplier, and customer reads.",
    inputSchema: {
      customerName: z.string().optional().describe("Optional customer name to pre-search on the Cliente 360 tab."),
      defaultTab: z.enum(["cliente_360", "cierre_dia", "reposicion_stock", "dashboard_ventas"]).optional().describe("Optional fullscreen tab to open into."),
    },
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: { caja: DEMO_CAJA_SESSION, ventasHoy: { totalRevenue: 12500 } },
  },
  {
    name: "open_shipment_prep",
    title: "Open shipment prep",
    description:
      "Combines catalog stock/weight data and a live shipping quote into one widget — resolves " +
      "items, computes total weight, and quotes couriers. Read-only, side-effect-free.",
    inputSchema: {
      items: z
        .array(z.object({ productId: z.string().min(1).describe("Product ID."), quantity: z.number().int().positive().describe("Units.") }))
        .min(1)
        .describe("Line items to prepare for shipment."),
      originPostalCode: z.string().describe("Origin postal code (4 digits)."),
      destinationPostalCode: z.string().describe("Destination postal code (4 digits)."),
      declaredValue: z.number().nonnegative().optional().describe("Declared value in ARS for insurance."),
    },
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: true },
    level: "read",
    fixture: { totalWeightGrams: 980, hasRealWeightData: true, shipping: { options: DEMO_SHIPPING_OPTIONS } },
  },
];
