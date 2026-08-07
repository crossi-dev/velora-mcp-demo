// lib/tools/supplier.ts — real names/descriptions/schemas from
// velora-track3-repo/src/lib/mcp/supplier-tools.ts. list_suppliers is
// read-only; the other four write real supplier/procurement records —
// refused here.

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";
import { DEMO_SUPPLIERS } from "../shared/fixtures";

export const supplierTools: DemoToolDef[] = [
  {
    name: "list_suppliers",
    title: "List suppliers",
    description: "Returns all suppliers for this business (up to 50, sorted by name).",
    inputSchema: {
      search: z.string().optional().describe("Optional name substring to filter suppliers."),
    },
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: { suppliers: DEMO_SUPPLIERS, total: DEMO_SUPPLIERS.length },
  },
  {
    name: "create_supplier",
    title: "Create supplier",
    description: "Creates a supplier for this business.",
    inputSchema: {
      name: z.string().min(1).describe("Supplier name (must be unique within this business)."),
      phone: z.string().optional().describe("Supplier phone number (optional)."),
      email: z.string().email().optional().describe("Supplier email address (optional)."),
      contactName: z.string().optional().describe("Contact person name (optional)."),
      leadTimeDays: z.number().int().positive().optional().describe("Default lead time in days (optional)."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "create_purchase_request",
    title: "Create purchase request",
    description: "Creates a procurement order (purchase request) to a supplier.",
    inputSchema: {
      supplierId: z.string().optional().describe("Existing supplier ID (optional if supplierName is provided)."),
      supplierName: z.string().optional().describe("Supplier name (optional if supplierId is provided)."),
      itemName: z.string().min(1).describe("Name of the item being ordered."),
      quantity: z.number().int().positive().describe("Quantity to order."),
      unitPrice: z.number().min(0).describe("Unit price per item in ARS."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "edit_supplier",
    title: "Edit supplier",
    description: "Updates an existing supplier's fields.",
    inputSchema: {
      supplierId: z.string().min(1).describe("ID of the supplier to update."),
      name: z.string().min(1).optional().describe("New supplier name (optional)."),
      phone: z.string().nullable().optional().describe("New phone number, or null to clear."),
      email: z.string().email().nullable().optional().describe("New email, or null to clear."),
      contactName: z.string().nullable().optional().describe("New contact person name, or null to clear."),
      leadTimeDays: z.number().int().positive().nullable().optional().describe("New lead time in days, or null to clear."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "delete_supplier",
    title: "Delete supplier",
    description: "Deletes a supplier from this business (with full audit trail).",
    inputSchema: {
      supplierId: z.string().min(1).describe("ID of the supplier to delete."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
];
