// lib/tools/fiscal.ts — real names/descriptions/schemas from
// velora-track3-repo/src/lib/mcp/fiscal-tools.ts.
// get_fiscal_readiness is a read (canned "ready" status); emit_invoice and
// emit_nota are real ARCA/AFIP emissions in production — refused here.

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";

export const fiscalTools: DemoToolDef[] = [
  {
    name: "get_fiscal_readiness",
    title: "Get fiscal readiness",
    description:
      "Checks whether the business is ready to emit real ARCA electronic invoices. " +
      "Returns { ready, missing, guidance } where ready=true means all fiscal fields " +
      "and the ARCA certificate are configured.",
    inputSchema: {},
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: { ready: true, missing: [], guidance: "" },
  },
  {
    name: "emit_invoice",
    title: "Emit invoice (ARCA)",
    description:
      "Emits an ARCA (formerly AFIP)-compliant electronic invoice (factura electrónica) " +
      "for the authenticated business and returns the CAE authorization code.",
    inputSchema: {
      customerCuit: z.string().describe("Customer CUIT/CUIL (11 digits, any format)."),
      amountARS: z.number().positive().describe("Invoice total in Argentine pesos (ARS)."),
      tipo: z.enum(["A", "B", "C"]).describe("A = IVA discriminado (B2B), B = consumidor final, C = monotributo."),
      concept: z.string().optional().describe("Items or concept description (optional)."),
      requestId: z.string().optional().describe("Optional idempotency nonce."),
    },
    annotations: { readOnlyHint: false, idempotentHint: false, destructiveHint: true, openWorldHint: true },
    level: "refuse",
  },
  {
    name: "emit_nota",
    title: "Emit credit/debit note (ARCA)",
    description:
      "Emits an ARCA-compliant Nota Crédito (NC) or Nota Débito (ND) against an original " +
      "AFIP invoice and returns the CAE authorization code.",
    inputSchema: {
      customerCuit: z.string().describe("Customer CUIT/CUIL (11 digits, any format)."),
      amountARS: z.number().positive().describe("Note total in Argentine pesos (ARS)."),
      tipo: z.enum(["A", "B", "C"]).describe("Invoice type letter for this nota."),
      kind: z.enum(["credito", "debito"]).describe("credito = Nota Crédito, debito = Nota Débito."),
      associatedInvoice: z
        .object({
          tipo: z.enum(["1", "6", "11"]).describe("WSFE tipoComprobante of the original factura: 1=A, 6=B, 11=C."),
          ptoVta: z.number().int().positive().describe("Punto de venta of the original invoice."),
          nro: z.number().int().positive().describe("Sequential number of the original invoice."),
        })
        .describe("Reference to the original invoice being credited or debited."),
      concept: z.string().optional().describe("Items or concept description (optional)."),
      requestId: z.string().optional().describe("Optional idempotency nonce."),
    },
    annotations: { readOnlyHint: false, idempotentHint: false, destructiveHint: true, openWorldHint: true },
    level: "refuse",
  },
];
