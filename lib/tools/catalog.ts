// lib/tools/catalog.ts — real names/descriptions/schemas from
// velora-track3-repo/src/lib/mcp/catalog-tools.ts. All six are catalog/stock
// WRITE tools in production — refused here (Nivel 3).

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";

export const catalogTools: DemoToolDef[] = [
  {
    name: "create_product",
    title: "Create product",
    description: "Creates a new product in the business catalog. Requires name and price.",
    inputSchema: {
      name: z.string().min(1).describe("Product name."),
      price: z.number().positive().describe("Selling price in ARS."),
      costPrice: z.number().positive().optional().describe("Purchase cost price in ARS (optional)."),
      weightGrams: z.number().int().positive().optional().describe("Weight in grams (optional)."),
      initialStock: z.number().int().min(0).default(0).describe("Initial stock quantity (default 0)."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "edit_product",
    title: "Edit product",
    description: "Updates a single product's fields (name, price, costPrice, or stockQuantity).",
    inputSchema: {
      productId: z.string().min(1).describe("ID of the product to update."),
      name: z.string().min(1).optional().describe("New product name (optional)."),
      price: z.number().positive().optional().describe("New selling price in ARS (optional)."),
      costPrice: z.number().positive().nullable().optional().describe("New cost price, or null to clear (optional)."),
      stockQuantity: z.number().int().min(0).optional().describe("Set stock to this value (optional)."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "stock_load",
    title: "Stock load",
    description: "Records inbound stock for a product — restock or initial stock, with an audit trail.",
    inputSchema: {
      productId: z.string().optional().describe("Existing product ID (optional if itemName resolves it)."),
      itemName: z.string().min(1).describe("Product name for resolution or auto-creation."),
      supplierId: z.string().optional().describe("Existing supplier ID (optional)."),
      supplierName: z.string().optional().describe("Supplier name (optional)."),
      quantity: z.number().int().positive().describe("Units received."),
      unitPrice: z.number().min(0).optional().describe("Cost per unit in ARS."),
      autoCreateProduct: z.boolean().default(false).describe("Auto-create product if not found."),
      createPurchaseRequest: z.boolean().default(false).describe("Also create a purchase request for this stock load."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "adjust_stock",
    title: "Adjust stock",
    description: "Sets the absolute stock quantity for a product (inventory sync, no audit trail).",
    inputSchema: {
      productId: z.string().min(1).describe("Product ID to update."),
      mode: z.literal("set").describe("Must be 'set'. Absolute-set is the only mode available via MCP."),
      quantity: z.number().int().min(0).describe("New absolute stock quantity."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "delete_product",
    title: "Delete product",
    description: "Deletes (or soft-archives, when it has sale records) a product from the catalog.",
    inputSchema: {
      productId: z.string().min(1).describe("ID of the product to delete."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "bulk_price_update",
    title: "Bulk price update",
    description: "Mass price change for all products or a specified subset in this business.",
    inputSchema: {
      amount: z.number().positive().describe("Adjustment amount — percentage or fixed ARS value depending on mode."),
      mode: z.enum(["percent", "fixed"]).describe("'percent' = percentage change; 'fixed' = absolute ARS change."),
      direction: z.enum(["up", "down", "set"]).describe("'up' raises, 'down' lowers, 'set' assigns an exact price."),
      productIds: z.array(z.string().min(1)).optional().describe("Specific product IDs to update. Omit to update ALL products."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
];
