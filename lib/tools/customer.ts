// lib/tools/customer.ts — real names/descriptions/schemas from
// velora-track3-repo/src/lib/mcp/customer-tools.ts. find_customer is
// read-only; upsert_customer and delete_customer write real records —
// refused here.

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";
import { DEMO_CUSTOMERS } from "../shared/fixtures";

export const customerTools: DemoToolDef[] = [
  {
    name: "find_customer",
    title: "Find customer",
    description:
      "Searches customers in the business by name and/or phone. Returns up to 20 matching " +
      "customers sorted by name.",
    inputSchema: {
      name: z.string().optional().describe("Customer name substring to search (case-insensitive)."),
      phone: z.string().optional().describe("Customer phone number or partial number to search."),
    },
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: { customers: DEMO_CUSTOMERS, total: DEMO_CUSTOMERS.length },
  },
  {
    name: "upsert_customer",
    title: "Upsert customer",
    description: "Creates a new customer or updates an existing one for the authenticated business.",
    inputSchema: {
      customerId: z.string().optional().describe("When provided, updates the customer with this id."),
      name: z.string().optional().describe("Customer display name."),
      phone: z.string().optional().describe("Customer phone number."),
      email: z.string().optional().describe("Customer email address (optional)."),
      address: z.string().optional().describe("Customer street address (optional)."),
      postalCode: z.string().optional().describe("Customer postal code (optional)."),
      city: z.string().optional().describe("Customer city or locality (optional)."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "delete_customer",
    title: "Delete customer",
    description: "Deletes a customer from this business (blocked when the customer has sales or invoices).",
    inputSchema: {
      customerId: z.string().min(1).describe("ID of the customer to delete."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
];
