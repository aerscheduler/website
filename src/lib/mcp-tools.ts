/**
 * The MCP server's named tools, for the reference on /docs/api/mcp.
 *
 * `src/content/mcp-tools.json` is the server's own list (GET /mcp/tools, refreshed at build by
 * scripts/sync-mcp-tools.mjs): each tool's name, area and who sees it. Everything else about
 * a tool (what it does, its inputs) is the API operation of the same name, so each row is
 * joined to openapi.json here and links to that operation's reference entry. A tool whose
 * operation is missing from the spec fails the build rather than render a dead link.
 */
import list from "@/content/mcp-tools.json";
import { getTagDocs } from "@/lib/openapi";

export type McpToolRow = { name: string; summary: string; audience: string; href: string };
export type McpToolGroup = { name: string; tools: McpToolRow[] };

export function getMcpToolGroups(): McpToolGroup[] {
  const byId = new Map<string, { summary: string; href: string }>();
  for (const tag of getTagDocs()) {
    for (const e of tag.endpoints) byId.set(e.operationId, { summary: e.summary, href: `/docs/api/${tag.slug}#${e.slug}` });
  }
  const groups: McpToolGroup[] = [];
  for (const t of list.tools) {
    const op = byId.get(t.name);
    if (!op) throw new Error(`[mcp-tools] tool ${t.name} has no operation in openapi.json`);
    let group = groups.find((g) => g.name === t.group);
    if (!group) groups.push((group = { name: t.group, tools: [] }));
    group.tools.push({ name: t.name, summary: op.summary, audience: t.audience, href: op.href });
  }
  return groups;
}

export const MCP_GENERIC_TOOLS: { name: string; title: string; description: string }[] = list.generic;
export const MCP_TOOL_COUNT = list.tools.length;
