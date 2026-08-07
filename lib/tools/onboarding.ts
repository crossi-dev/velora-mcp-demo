// lib/tools/onboarding.ts — real names/descriptions/schemas from
// velora-track3-repo/src/lib/mcp/onboarding-tools.ts. Every tool here
// writes a real credential or bulk-creates real product rows in
// production — refused here (Nivel 3), even though the OAuth-redirect path
// never carries a secret through chat: the demo still must not touch a real
// integration or database.

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";

export const onboardingTools: DemoToolDef[] = [
  {
    name: "connect_mercadopago",
    title: "Connect MercadoPago",
    description:
      "Connects MercadoPago for this business using the BYOA OAuth-redirect model. Primary: " +
      "returns an authorization URL. Fallback: accepts a production access token directly.",
    inputSchema: {
      accessToken: z.string().min(20).startsWith("APP_USR-").optional().describe("Optional MercadoPago production access token."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: true },
    level: "refuse",
  },
  {
    name: "connect_pedidosya",
    title: "Connect PedidosYa",
    description:
      "Connects PedidosYa for this business using the BYOA secure-form model. Primary: returns " +
      "a secure link. Fallback: accepts an API token directly.",
    inputSchema: {
      apiToken: z.string().min(1).optional().describe("Optional PedidosYa API token."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "connect_whatsapp",
    title: "Connect WhatsApp",
    description:
      "Connects WhatsApp Business using the BYOA Meta Embedded Signup model. Primary: returns " +
      "a signup link. Optional: registers a phone number as a lightweight pre-step.",
    inputSchema: {
      phone: z.string().min(8).optional().describe("Optional WhatsApp Business phone in E.164 format."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "connect_tiendanube",
    title: "Connect Tienda Nube",
    description:
      "Connects Tienda Nube (Nuvemshop) using the BYOA OAuth-redirect model. Returns an " +
      "authorization URL — no token ever passes through chat. Gated behind env config in production.",
    inputSchema: {},
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: true },
    level: "refuse",
  },
  {
    name: "upload_catalog",
    title: "Upload catalog",
    description: "Bulk-creates products in the business catalog from a structured list (up to 50 items).",
    inputSchema: {
      products: z
        .array(z.object({ name: z.string().describe("Product name."), price: z.number().describe("Selling price in ARS.") }))
        .min(1)
        .max(50)
        .describe("List of products to create (1–50 items)."),
    },
    annotations: { readOnlyHint: false, idempotentHint: false, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
];
