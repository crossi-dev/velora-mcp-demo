import { ALL_DEMO_TOOLS, PUBLIC_SAFE_TOOLS } from "@/lib/demo-tools";

export default function HomePage() {
  const refuseCount = ALL_DEMO_TOOLS.length - PUBLIC_SAFE_TOOLS.length;

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px", lineHeight: 1.6 }}>
      <h1 style={{ fontFamily: "'Fraunces', serif", color: "#1B3A6B" }}>
        Velora MCP — public demo
      </h1>
      <p>
        This is a free, always-on demo of Velora&apos;s agentic-commerce MCP toolkit, hosted on
        Vercel Hobby. It is a public demo with sample data, <strong>not</strong> the production
        server — the production app runs at <a href="https://somosvelora.com">somosvelora.com</a>. Nothing here touches real business data.
      </p>
      <h2 style={{ fontFamily: "'Fraunces', serif", color: "#1B3A6B" }}>Endpoints</h2>
      <ul>
        <li>
          <code>/api/mcp</code> — the full tool surface ({ALL_DEMO_TOOLS.length} tools).
        </li>
        <li>
          <code>/api/mcp/public</code> — read-only subset with zero side effects ({PUBLIC_SAFE_TOOLS.length} tools).
        </li>
      </ul>
      <h2 style={{ fontFamily: "'Fraunces', serif", color: "#1B3A6B" }}>How each tool behaves</h2>
      <p>
        <strong>Pure</strong> — <code>validate_cuit</code> runs the real AFIP check-digit
        algorithm against whatever you send it. <strong>Read</strong> — tools that only look
        things up return a fixed, fictional dataset (&quot;Almacén Demo SRL&quot;), always
        labeled <code>[DEMO]</code> with <code>_demo: true</code>.{" "}
        <strong>Refuse</strong> — the {refuseCount} tools that would emit a real invoice, move
        real money, send a real WhatsApp message, or write a real database row return{" "}
        <code>isError: true</code> with an honest explanation instead of a fabricated result.
      </p>
      <h2 style={{ fontFamily: "'Fraunces', serif", color: "#1B3A6B" }}>Try it</h2>
      <p>
        This is a real request/response pair against the live endpoint above — copy it into a
        terminal to run it yourself:
      </p>
      <pre
        style={{
          background: "#1B3A6B",
          color: "#FAF6EE",
          padding: 16,
          borderRadius: 8,
          overflowX: "auto",
          fontSize: 13,
        }}
      >
        <code>{`curl -s https://tools.somosvelora.com/api/mcp \\
  -H "Content-Type: application/json" \\
  -H "Accept: application/json, text/event-stream" \\
  -H "MCP-Protocol-Version: 2025-06-18" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"validate_cuit","arguments":{"cuit":"20-12345678-6"}}}'`}</code>
      </pre>
      <p>Response:</p>
      <pre
        style={{
          background: "#F0EAD8",
          color: "#1B3A6B",
          padding: 16,
          borderRadius: 8,
          overflowX: "auto",
          fontSize: 13,
        }}
      >
        <code>{`event: message
data: {"result":{"content":[{"type":"text","text":"{\\"valid\\":true,\\"normalized\\":\\"20123456786\\",\\"formatted\\":\\"20-12345678-6\\",\\"prefix\\":\\"20\\",\\"body\\":\\"12345678\\",\\"checkDigit\\":\\"6\\",\\"personType\\":\\"fisica_masculina\\",\\"personTypeDescription\\":\\"Persona física (masculino).\\"}"}],"isError":false},"jsonrpc":"2.0","id":1}`}</code>
      </pre>
      <p>
        Source: <a href="https://github.com/crossi-dev/velora-mcp-demo">github.com/crossi-dev/velora-mcp-demo</a>
      </p>
    </main>
  );
}
