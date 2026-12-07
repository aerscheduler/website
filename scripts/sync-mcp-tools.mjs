/**
 * Pull the MCP server's tool list before building the docs, the same way
 * sync-openapi.mjs pulls the API description, and for the same reason: a committed
 * copy that nothing refreshes drifts from what the server offers.
 *
 * `src/content/mcp-tools.json` is what /docs/api/mcp renders its tool reference from
 * (src/lib/mcp-tools.ts). It is refreshed from the deployed API here, and stays
 * committed only as the fallback for a build that cannot reach the API.
 *
 * Run: node scripts/sync-mcp-tools.mjs   (wired into `npm run build`)
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const FILE = path.join(process.cwd(), "src", "content", "mcp-tools.json");
const LIVE = process.env.MCP_TOOLS_URL ?? "https://api.aerscheduler.com/mcp/tools";

async function fetchLive() {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(LIVE, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const list = await res.json();
      if (!Array.isArray(list?.tools) || !list.tools.length || !Array.isArray(list.generic)) throw new Error("response is not a tool list");
      return list;
    } catch (err) {
      console.warn(`[mcp-tools] attempt ${attempt}/3 failed: ${err.message}`);
    }
  }
  return null;
}

const committed = readFileSync(FILE, "utf8");
const live = await fetchLive();
if (!live) {
  console.warn(`::warning::[mcp-tools] could not read ${LIVE}: building from the committed copy, which may be behind the deployed API.`);
  process.exit(0);
}
const next = `${JSON.stringify(live, null, 2)}\n`;
if (next === committed) {
  console.log(`[mcp-tools] committed copy already matches ${LIVE} (${live.tools.length} tools).`);
} else {
  writeFileSync(FILE, next);
  const before = new Set(JSON.parse(committed).tools.map((t) => t.name));
  const after = live.tools.map((t) => t.name);
  const added = after.filter((n) => !before.has(n));
  const removed = [...before].filter((n) => !after.includes(n));
  console.log(`[mcp-tools] synced from ${LIVE}: ${before.size} → ${after.length} tools.`);
  if (added.length) console.log(`[mcp-tools]   + ${added.join(", ")}`);
  if (removed.length) console.log(`[mcp-tools]   - ${removed.join(", ")}`);
}
