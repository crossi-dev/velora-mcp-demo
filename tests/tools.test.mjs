import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { ALL_DEMO_TOOLS, PUBLIC_SAFE_TOOLS } from "../lib/demo-tools.ts";
import { registerDemoTools } from "../lib/shared/register.ts";

/** Registers the tools on a stand-in server and returns them by name. */
function register(defs) {
  const tools = new Map();
  registerDemoTools(
    { registerTool: (name, meta, handler) => tools.set(name, { meta, handler }) },
    defs,
  );
  return tools;
}

const body = (result) => JSON.parse(result.content[0].text);
const refused = ALL_DEMO_TOOLS.filter((t) => t.level === "refuse");

test("tool names are unique and the README states the real counts", () => {
  assert.equal(new Set(ALL_DEMO_TOOLS.map((t) => t.name)).size, ALL_DEMO_TOOLS.length);
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.ok(readme.includes(`| \`/api/mcp\` | ${ALL_DEMO_TOOLS.length} |`));
  assert.ok(readme.includes(`| \`/api/mcp/public\` | ${PUBLIC_SAFE_TOOLS.length} |`));
  assert.ok(readme.includes(`**Refuse** (${refused.length} tools)`));
});

test("the public endpoint only has tools marked read-only", () => {
  for (const tool of PUBLIC_SAFE_TOOLS) {
    assert.notEqual(tool.level, "refuse", tool.name);
    assert.equal(tool.annotations?.readOnlyHint, true, tool.name);
  }
  for (const tool of refused) assert.equal(tool.annotations?.readOnlyHint, false, tool.name);
});

test("every refusing tool returns an error and no result data", () => {
  const tools = register(refused);
  for (const { name } of refused) {
    const result = tools.get(name).handler({});
    assert.equal(result.isError, true, name);
    assert.deepEqual(Object.keys(body(result)), ["code", "message"], name);
    assert.equal(body(result).code, "DEMO_DISABLED", name);
  }
});

test("every read tool labels its answer as sample data", () => {
  const reads = ALL_DEMO_TOOLS.filter((t) => t.level === "read");
  const tools = register(reads);
  for (const { name } of reads) {
    const result = tools.get(name).handler({});
    assert.equal(result.isError, false, name);
    assert.equal(body(result)._demo, true, name);
    assert.match(body(result).banner, /^\[DEMO\]/, name);
  }
});

test("validate_cuit computes its answer from the input", () => {
  const { handler } = register(ALL_DEMO_TOOLS).get("validate_cuit");
  assert.equal(body(handler({ cuit: "20-12345678-6" })).valid, true);
  assert.equal(body(handler({ cuit: "20-12345678-7" })).valid, false);
});
