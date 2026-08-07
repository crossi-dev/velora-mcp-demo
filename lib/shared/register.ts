// lib/shared/register.ts — turns a DemoToolDef[] into real registerTool()
// calls on the mcp-handler server instance, per the honesty contract in
// 63-Endpoint-MCP-Demo.md section 3.
//
// mcp-handler 2.x / @modelcontextprotocol/server 2.x API (VERIFIED against
// https://github.com/vercel/mcp-handler README.md + docs/ADVANCED.md,
// 2026-08-07): server.registerTool(name, { title, description, inputSchema,
// annotations }, handler) where inputSchema is a full z.object({...}), not a
// raw shape — the raw shapes below are wrapped with z.object() here.

import { z } from "zod";
import type { DemoToolDef } from "./types";

const DEMO_BANNER =
  "[DEMO] Datos de muestra — el backend de producción de Velora está pausado.";

function textResult(payload: unknown, isError = false) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(payload) }],
    isError,
  };
}

function refusalMessage(toolName: string): string {
  return (
    `Esta herramienta ("${toolName}") ejecuta una acción real (fiscal, de pago, de mensajería, ` +
    "o una escritura irreversible) en el servidor de producción de Velora. " +
    "En este endpoint de demo NO se simula: un CAE, un ID de pago, un envío o un mensaje " +
    "inventados serían un registro falso. El schema y el contrato de esta tool son los mismos " +
    "que los de producción — solo la ejecución está deshabilitada acá. " +
    "Backend real: pausado a propósito por costo (ver tools.somosvelora.com)."
  );
}

/**
 * Registers every tool in `defs` on `server`, wrapped per its honesty level.
 * `server` is typed structurally (not imported from the SDK) so this helper
 * works against whatever concrete McpServer type mcp-handler's callback
 * hands us — `registerTool`'s real config type is wider than what we build
 * here (title/description/inputSchema/annotations), so `any` on the config
 * param avoids a spurious structural-typing mismatch without weakening the
 * DemoToolDef contract this file actually constructs from.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function registerDemoTools(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  server: { registerTool: (name: string, meta: any, handler: any) => void },
  defs: DemoToolDef[],
): void {
  for (const def of defs) {
    const description =
      def.level === "refuse" ? `[demo: deshabilitada] ${def.description}` : def.description;

    const meta = {
      title: def.title,
      description,
      inputSchema: z.object(def.inputSchema),
      ...(def.annotations ? { annotations: def.annotations } : {}),
    };

    let handler: (args: Record<string, unknown>) => unknown;

    if (def.level === "pure") {
      if (!def.pureHandler) throw new Error(`Tool ${def.name} is "pure" but has no pureHandler`);
      const pureHandler = def.pureHandler;
      handler = (args) => textResult(pureHandler(args));
    } else if (def.level === "read") {
      const fixture = def.fixture;
      handler = () =>
        textResult({
          _demo: true,
          banner: DEMO_BANNER,
          ...(typeof fixture === "object" && fixture !== null ? fixture : { data: fixture }),
        });
    } else {
      const toolName = def.name;
      handler = () =>
        textResult({ code: "DEMO_DISABLED", message: refusalMessage(toolName) }, true);
    }

    server.registerTool(def.name, meta, handler);
  }
}
