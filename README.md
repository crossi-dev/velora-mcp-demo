# velora-mcp-demo

Free, always-on **public demo** of the [Velora](https://www.somosvelora.com) agentic-commerce
MCP toolkit — hosted on Vercel's free Hobby plan, $0/month, no card, no billing cycle.

Serves `tools.somosvelora.com` as a public demo with sample data only. The production app
runs at https://somosvelora.com; this demo is a live
MCP server, Streamable HTTP transport, real tool schemas, and an explicit honesty design
instead of a dead link.

## Endpoints

- `/api/mcp` — demo tool surface (50 tools, copied from the production tool set; production registers 62).
- `/api/mcp/public` — read-only subset with zero side effects (22 tools).

## Three honesty levels (see `lib/shared/types.ts` and `lib/shared/register.ts`)

1. **Pure** — `validate_cuit` runs the real Argentine AFIP/ARCA check-digit algorithm for real,
   against whatever CUIT/CUIL you send it. No fixture involved.
2. **Read** — tools that only look something up (catalog, customers, caja balance, sales
   metrics, shipping quotes, connection status, the `open_*` MCP Apps widgets, …) return a
   fixed, fictional dataset (**"Almacén Demo SRL"**). Every response carries a
   `[DEMO] Datos de muestra — demo pública; la app de producción corre en somosvelora.com.`
   banner (English: "[DEMO] Sample data — public demo; the production app runs at somosvelora.com.") and
   `_demo: true` in its JSON body — never mistakable for a real business.
3. **Refuse** — tools with a real side effect in production (`emit_invoice`, `emit_nota`,
   `register_sale`, `create_tracked_payment_link`, `send_whatsapp_text`,
   `caja_ciclo_caja`, `connect_mercadopago`, …) return `isError: true` with an honest
   explanation. **No fabricated CAE, payment id, tracking number, or credential — ever.** The
   tool's name, description, and input schema are still the real production ones; only the
   execution is disabled.

## Where the tool names/schemas came from

Every tool name, description, and Zod input shape here is copied/trimmed from the tools
registered in Velora's production codebase (`src/lib/mcp/*.ts`), not invented. Counts, measured
on 2026-12-18: this demo serves **50** tools at `/api/mcp` and **22** at `/api/mcp/public`;
the production server registers **62** tools (61 live, 1 behind a configuration flag),
including the pure helpers `validate_cuit`, `validate_cuil`, `validate_cbu`, `split_iva` and
`to_afip_date`. The 9 pure no-auth tools are served by production itself at
`https://somosvelora.com/api/mcp/public`. The demo is a subset of the production tool set,
not the whole of it.

## Stack

Next.js (App Router) + [`mcp-handler`](https://github.com/vercel/mcp-handler) 2.x +
`@modelcontextprotocol/server` 2.x + Zod 4. Deployed on Vercel Hobby.

## Local dev

```bash
npm install
npm run dev
# http://localhost:3000/api/mcp
```

## Status

Demo endpoint — sample data only. The real Velora product lives at
[somosvelora.com](https://www.somosvelora.com); this repo is a portfolio/demo piece, not the
production system.
