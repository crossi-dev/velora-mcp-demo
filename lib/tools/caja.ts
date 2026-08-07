// lib/tools/caja.ts — real names/descriptions/schemas from
// velora-track3-repo/src/lib/mcp/caja-tools.ts. caja_consultar_saldo is
// read-only; caja_ciclo_caja and caja_registrar_movimiento are real money
// mutations in production — refused here.

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";
import { DEMO_CAJA_SESSION } from "../shared/fixtures";

export const cajaTools: DemoToolDef[] = [
  {
    name: "caja_consultar_saldo",
    title: "Consult cash balance",
    description:
      "Queries the current cash register balance for the authenticated business — the open " +
      "session data or the last closed session. Read-only.",
    inputSchema: {},
    annotations: { readOnlyHint: true, idempotentHint: true, destructiveHint: false, openWorldHint: false },
    level: "read",
    fixture: DEMO_CAJA_SESSION,
  },
  {
    name: "caja_ciclo_caja",
    title: "Open or close cash shift",
    description: "Opens or closes a cash register shift for the authenticated business.",
    inputSchema: {
      action: z.enum(["abrir", "cerrar"]).describe("'abrir' to open a shift, 'cerrar' to close it."),
      monto: z.number().finite().min(0).describe("Opening float (abrir) or physically counted cash (cerrar) in ARS."),
      nota: z.string().max(500).optional().describe("Optional operator note."),
    },
    annotations: { readOnlyHint: false, idempotentHint: false, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
  {
    name: "caja_registrar_movimiento",
    title: "Register cash movement (caja)",
    description:
      "Records a cash movement tied to the OPEN caja shift: income, expense, withdrawal, tax, or payroll.",
    inputSchema: {
      tipo: z.enum(["ingreso", "gasto", "retiro", "sangria", "sangría", "impuesto", "sueldo"]).describe("Movement type."),
      monto: z.number().finite().positive().describe("Positive amount in ARS."),
      descripcion: z.string().min(1).max(500).describe("Movement description."),
    },
    annotations: { readOnlyHint: false, idempotentHint: true, destructiveHint: true, openWorldHint: false },
    level: "refuse",
  },
];
