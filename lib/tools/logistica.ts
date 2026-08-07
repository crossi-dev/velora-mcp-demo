// lib/tools/logistica.ts — real names/descriptions/schemas from
// velora-track3-repo/src/lib/mcp/logistica-tools.ts and
// _lib/logistica-helpers.ts (get_package_profile). quote_shipping,
// track_shipment, and get_package_profile are reads; create_shipment
// creates a real courier label in production — refused here.

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";
import { DEMO_SHIPPING_OPTIONS } from "../shared/fixtures";

export const logisticaTools: DemoToolDef[] = [
  {
    name: "quote_shipping",
    title: "Quote shipping",
    description:
      "Quotes shipment rates from every active courier configured for the authenticated " +
      "business and returns options sorted by price ascending.",
    inputSchema: {
      originPostalCode: z.string().describe("Origin postal code (4 digits)."),
      destinationPostalCode: z.string().describe("Destination postal code (4 digits)."),
      weightGrams: z.number().positive().describe("Total shipment weight in grams."),
      declaredValue: z.number().nonnegative().optional().describe("Declared value in ARS for insurance."),
    },
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: true },
    level: "read",
    fixture: { options: DEMO_SHIPPING_OPTIONS, cheapestPriceARS: DEMO_SHIPPING_OPTIONS[1].priceARS },
  },
  {
    name: "create_shipment",
    title: "Create shipment",
    description: "Creates a physical shipment via the chosen courier and returns a tracking number and label URL.",
    inputSchema: {
      provider: z.string().describe("Courier slug from quote_shipping ('andreani', 'oca')."),
      saleId: z.string().describe("Velora Sale ID."),
      customerName: z.string().describe("Recipient first name."),
      customerLastName: z.string().optional().describe("Recipient last name (optional)."),
      customerAddress: z.string().describe("Recipient street name."),
      customerAddressNumber: z.string().optional().describe("Recipient street number (required by OCA)."),
      customerPostalCode: z.string().describe("Recipient postal code."),
      customerCity: z.string().optional().describe("Recipient city (optional)."),
      customerProvince: z.string().optional().describe("Recipient province (required by OCA)."),
      customerPhone: z.string().optional().describe("Recipient phone number (optional)."),
      customerDni: z.string().optional().describe("Recipient DNI (required by Andreani in production)."),
      service: z.string().optional().describe("Courier-specific service key (defaults to 'domicilio')."),
      weightGrams: z.number().positive().describe("Total shipment weight in grams."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: true },
    level: "refuse",
  },
  {
    name: "track_shipment",
    title: "Track shipment",
    description: "Tracks the current status and event history of a shipment by tracking number.",
    inputSchema: {
      trackingNumber: z.string().describe("Tracking number returned by the courier at shipment creation time."),
      provider: z.string().describe("Courier that created the shipment ('andreani', 'oca')."),
    },
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: true },
    level: "read",
    fixture: { status: "en_camino", events: [{ date: "2026-08-06T14:00:00.000Z", description: "Salió a reparto" }] },
  },
  {
    name: "get_package_profile",
    title: "Get package profile",
    description:
      "Computes the shipment weight and item breakdown for a package. Accepts a saleId, a " +
      "list of productIds, or an explicit weightGramsOverride.",
    inputSchema: {
      saleId: z.string().optional().describe("Velora Sale ID (takes priority over productIds)."),
      productIds: z.array(z.string()).optional().describe("Array of Velora Product IDs (assumes qty=1 per id)."),
      weightGramsOverride: z.number().positive().optional().describe("Explicit weight override in grams."),
    },
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: { weightGrams: 500, hasRealWeightData: false, itemCount: 1, breakdown: [] },
  },
];
