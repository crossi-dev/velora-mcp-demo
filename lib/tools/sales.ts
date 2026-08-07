// lib/tools/sales.ts — real names/descriptions/schemas from
// velora-track3-repo/src/lib/mcp/sales-tools.ts. All three are money-path
// writes in production — refused here.

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";

const SALE_ITEM_SCHEMA = z.object({
  productId: z.string().min(1).describe("Product ID."),
  quantity: z.number().int().positive().describe("Units sold (positive integer)."),
  unitPrice: z.number().positive().optional().describe("Sale price per unit in ARS (optional; catalog price used when omitted)."),
});

export const salesTools: DemoToolDef[] = [
  {
    name: "register_sale",
    title: "Register sale",
    description:
      "Records a sale for the authenticated business. Creates a full Sale with SaleItems, " +
      "decrements inventory, creates a CashMovement and Invoice.",
    inputSchema: {
      items: z.array(SALE_ITEM_SCHEMA).min(1).max(500).describe("Line items for the sale."),
      customerId: z.string().optional().describe("Optional customer ID. Omit for anonymous sales."),
      paymentMethod: z.enum(["efectivo", "transferencia", "mp", "qr", "modo"]).optional().describe("Defaults to 'efectivo' when omitted."),
      requestId: z.string().optional().describe("Optional idempotency override."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "register_movement",
    title: "Register cash movement",
    description:
      "Records a cash-register movement for the authenticated business ('purchase', 'income', " +
      "'salary', 'tax', 'adjustment').",
    inputSchema: {
      type: z.enum(["purchase", "tax", "salary", "adjustment", "income", "sale"]).describe("Movement type."),
      description: z.string().min(1).describe("Description (e.g. 'Pago proveedor Distribuidora ABC')."),
      amount: z.number().positive().describe("Amount in ARS (always positive)."),
      date: z.string().optional().describe("ISO 8601 date/datetime. Defaults to now."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "return_sale",
    title: "Return sale",
    description:
      "Reverses the N most-recent sales within a time window. Restores inventory, removes " +
      "CashMovement, SaleItem, Invoice, and Sale records. Destructive and irreversible.",
    inputSchema: {
      confirm: z.literal(true).describe("Must be explicitly true to confirm reversing sales."),
      count: z.number().int().positive().max(10).default(1).describe("Number of recent sales to reverse (max 10)."),
      cutoffHours: z.number().positive().max(48).default(24).describe("Only consider sales within the last N hours (max 48)."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
];
