// lib/demo-tools.ts — aggregates every tool pack and registers them on the
// mcp-handler server instance. See 63-Endpoint-MCP-Demo.md (cerebro vault,
// project note, 2026-08-05) for the full design rationale.

import { registerDemoTools } from "./shared/register";
import { pureTools } from "./tools/pure";
import { fiscalTools } from "./tools/fiscal";
import { catalogTools } from "./tools/catalog";
import { ventasTools } from "./tools/ventas";
import { salesTools } from "./tools/sales";
import { customerTools } from "./tools/customer";
import { logisticaTools } from "./tools/logistica";
import { messagingTools } from "./tools/messaging";
import { connectionTools } from "./tools/connection";
import { cajaTools } from "./tools/caja";
import { paymentsTools } from "./tools/payments";
import { supplierTools } from "./tools/supplier";
import { reportesTools } from "./tools/reportes";
import { onboardingTools } from "./tools/onboarding";
import { widgetsExtraTools } from "./tools/widgets-extra";
import type { DemoToolDef } from "./shared/types";

/** All ~49 tools mirrored from the real, currently-registered production MCP server. */
export const ALL_DEMO_TOOLS: DemoToolDef[] = [
  ...pureTools,
  ...fiscalTools,
  ...catalogTools,
  ...ventasTools,
  ...salesTools,
  ...customerTools,
  ...logisticaTools,
  ...messagingTools,
  ...connectionTools,
  ...cajaTools,
  ...paymentsTools,
  ...supplierTools,
  ...reportesTools,
  ...onboardingTools,
  ...widgetsExtraTools,
];

/** Subset with no side effects at all in production (pure + read) — used by the /api/mcp/public route. */
export const PUBLIC_SAFE_TOOLS: DemoToolDef[] = ALL_DEMO_TOOLS.filter((t) => t.level !== "refuse");

export function registerAllDemoTools(server: Parameters<typeof registerDemoTools>[0]): void {
  registerDemoTools(server, ALL_DEMO_TOOLS);
}

export function registerPublicSafeDemoTools(server: Parameters<typeof registerDemoTools>[0]): void {
  registerDemoTools(server, PUBLIC_SAFE_TOOLS);
}
