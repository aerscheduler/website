// The AI apps and agents with their own page at /mcp/<slug>: what each is, its logo, and how
// to connect it to the AerScheduler MCP server. Plain .mjs so scripts/build-search-index.mjs
// can import it too (it cannot read TypeScript).
//
// Steps were checked against each vendor's own documentation on 2026-12-05. Vendors move
// their menus, so steps name the screen loosely and always lead with the server URL, which
// does not move. `logo` is a file in public/ai-platforms/ (from Simple Icons, CC0 path data;
// the marks belong to their owners) or null, which shows a plain tile with the initial:
//   - ChatGPT: official OpenAI / ChatGPT blossom mark (Simple Icons v13 path data).
//   - Grok Bot: Grok mark (Lobe Icons SVG path data).
//   - Instaclaw: official app icon from instaclaw.io.
//   - OpenClaw: the official mascot from openclaw.ai/brand (MIT project, no brand policy
//     restricting it; checked 2026-12-06).
//
// RULES: claim only what the vendor documents. Where a step is reported by third parties
// rather than the vendor (Muse custom connectors), say so in `note`.

export const MCP_URL = "https://api.aerscheduler.com/mcp";

/** @typedef {{ slug: string, name: string, maker: string, kind: "chat" | "agent" | "coding", logo: string | null, color: string, summary: string, steps: string[], code?: { label: string, text: string }[], note?: string, faqs: { q: string, a: string }[] }} AiPlatform */

/** @type {AiPlatform[]} */
export const AI_PLATFORMS = [
  {
    slug: "chatgpt",
    name: "ChatGPT",
    maker: "OpenAI",
    kind: "chat",
    logo: "/ai-platforms/chatgpt.svg",
    color: "#10A37F",
    summary: "Add AerScheduler to ChatGPT as a custom MCP connector and run your schedule, aircraft and billing from a chat.",
    steps: [
      "In ChatGPT, open Settings and find Apps, Connectors or Plugins (the name depends on your version).",
      "Add a custom MCP server or connector. Some plans need Developer mode switched on first, and in a workspace an admin may have to allow it.",
      `Paste the server URL, ${MCP_URL}, and choose OAuth for authentication.`,
      "Save. ChatGPT opens an AerScheduler page: sign in, or create an account, pick your organization and choose Allow.",
      "Turn the AerScheduler connector on in a chat and ask away.",
    ],
    faqs: [
      { q: "Which ChatGPT plans can add a custom MCP connector?", a: "OpenAI decides that and has changed it over time; custom connectors have needed Developer mode on some plans. If you do not see the option, check OpenAI's help page for your plan." },
    ],
  },
  {
    slug: "claude",
    name: "Claude",
    maker: "Anthropic",
    kind: "chat",
    logo: "/ai-platforms/claude.svg",
    color: "#D97757",
    summary: "Add AerScheduler to Claude as a custom connector, on the web or in the desktop app.",
    steps: [
      "In Claude, open Connectors (under Customize or Settings).",
      "Choose Add custom connector and name it AerScheduler.",
      `Paste the server URL, ${MCP_URL}, and choose Add.`,
      "Choose Connect. An AerScheduler page opens: sign in, or create an account, pick your organization and choose Allow.",
    ],
    note: "On Team and Enterprise plans an owner adds the connector under Organization settings first. Claude's free plan allows one custom connector.",
    faqs: [
      { q: "Does Claude need my AerScheduler password?", a: "No. Claude never sees it. You sign in on an AerScheduler page and approve the connection; Claude gets a token that you can revoke at any time." },
    ],
  },
  {
    slug: "gemini",
    name: "Gemini",
    maker: "Google",
    kind: "chat",
    logo: "/ai-platforms/gemini.svg",
    color: "#8E75B2",
    summary: "Connect Google's Gemini to AerScheduler with one command, then manage your operation from the terminal.",
    steps: [
      "Add the server with the command below, or add it to ~/.gemini/settings.json by hand.",
      "Start Gemini and run /mcp. The first time, it opens an AerScheduler page: sign in, pick your organization and choose Allow.",
    ],
    code: [
      { label: "Add the server", text: `gemini mcp add --transport http aerscheduler ${MCP_URL}` },
      { label: "~/.gemini/settings.json", text: `{\n  "mcpServers": {\n    "aerscheduler": { "httpUrl": "${MCP_URL}" }\n  }\n}` },
    ],
    faqs: [
      { q: "Does this work in the Gemini app?", a: "Today MCP connections run through Google's Gemini command-line client. When the web and mobile Gemini apps support custom MCP servers, the same URL is all they will need." },
    ],
  },
  {
    slug: "muse",
    name: "Muse",
    maker: "Meta",
    kind: "agent",
    logo: "/ai-platforms/muse.svg",
    color: "#0467DF",
    summary: "Ask Meta's Muse to connect to AerScheduler and it can book flights and keep track of your aircraft for you.",
    steps: [
      `Ask Muse to add a custom connector for AerScheduler at ${MCP_URL}, using OAuth sign-in.`,
      "When Muse asks you to sign in, an AerScheduler page opens: sign in, or create an account, pick your organization and choose Allow.",
      "Ask Muse something like \"What's on my schedule this week?\" to check it worked.",
    ],
    note: "Muse builds custom connectors from a request in chat. Meta does not review custom connectors, and at the time of writing the steps above come from third-party reports rather than Meta's own documentation.",
    faqs: [
      { q: "Is AerScheduler one of Muse's built-in connectors?", a: "Not yet. Muse's built-in list is chosen by Meta. A custom connector does the same job today." },
    ],
  },
  {
    slug: "openclaw",
    name: "OpenClaw",
    maker: "OpenClaw",
    kind: "agent",
    logo: "/ai-platforms/openclaw.svg",
    color: "#E2533D",
    summary: "Give your OpenClaw agent the AerScheduler MCP server and it can run your bookings and keep an eye on your aircraft.",
    steps: [
      `Ask your OpenClaw agent to add the AerScheduler MCP server at ${MCP_URL}, or add it to its MCP configuration yourself.`,
      "Open the sign-in link it gives you: sign in to AerScheduler, pick your organization and choose Allow.",
      "For an agent that runs with nobody at a browser, use an AerScheduler API key as a bearer token instead (an admin creates one in Settings, API keys).",
    ],
    faqs: [
      { q: "Will it stay connected while my agent runs in the background?", a: "Yes. The connection renews itself every time it is used and lasts until you disconnect it, or until it goes unused for 90 days." },
    ],
  },
  {
    slug: "instaclaw",
    name: "Instaclaw",
    maker: "Instaclaw",
    kind: "agent",
    logo: "/ai-platforms/instaclaw.png",
    color: "#111111",
    summary: "Connect your Instaclaw agent to AerScheduler so you can text it to check availability, book flights, or check maintenance.",
    steps: [
      `Text or message your Instaclaw agent to add the AerScheduler MCP server at ${MCP_URL}, or add it in your agent's MCP settings.`,
      "Open the AerScheduler sign-in link it sends back: sign in, or create an account, pick your organization and choose Allow.",
      "For unattended tasks without a browser sign-in, give it an AerScheduler API key as a bearer token (an admin creates one in Settings, API keys).",
    ],
    faqs: [
      { q: "Will it stay connected while my agent runs in the background?", a: "Yes. The connection renews itself every time it is used and lasts until you disconnect it, or until it goes unused for 90 days." },
    ],
  },
  {
    slug: "grok-bot",
    name: "Grok Bot",
    maker: "xAI",
    kind: "agent",
    logo: "/ai-platforms/grok-bot.svg",
    color: "#000000",
    summary: "Connect xAI's Grok Bot to AerScheduler so your persistent cloud agent can manage bookings, aircraft status and billing.",
    steps: [
      `In Grok Bot, ask your bot to add a custom MCP server named AerScheduler at ${MCP_URL} (or add it under your workspace connectors).`,
      "Choose Authorize on the connection prompt. An AerScheduler page opens: sign in, or create an account, pick your organization and choose Allow.",
      "Ask Grok Bot something like \"Which aircraft are free tomorrow afternoon?\" to confirm the tools are connected.",
    ],
    faqs: [
      { q: "Will it stay connected across background runs?", a: "Yes. Once authorized, Grok Bot reuses the OAuth session and refreshes it automatically until you disconnect it in Profile & account, Security." },
    ],
  },
  {
    slug: "claude-code",
    name: "Claude Code",
    maker: "Anthropic",
    kind: "coding",
    logo: "/ai-platforms/claude-code.svg",
    color: "#D97757",
    summary: "Connect Claude Code to AerScheduler with one command, for scripts, reports and integrations against your own data.",
    steps: ["Add the server with the command below.", "Run /mcp in Claude Code and choose AerScheduler to sign in."],
    code: [
      { label: "Add the server", text: `claude mcp add --transport http aerscheduler ${MCP_URL}` },
      { label: "Or with an API key", text: `claude mcp add --transport http aerscheduler ${MCP_URL} \\\n  --header "Authorization: Bearer $AERSCHEDULER_KEY"` },
    ],
    faqs: [],
  },
  {
    slug: "cursor",
    name: "Cursor",
    maker: "Anysphere",
    kind: "coding",
    logo: "/ai-platforms/cursor.svg",
    color: "#000000",
    summary: "Add AerScheduler to Cursor's MCP settings and build against your school's real schedule and fleet.",
    steps: ["Add the server to ~/.cursor/mcp.json as below.", "Open Cursor's MCP settings and sign in to AerScheduler when it asks."],
    code: [{ label: "~/.cursor/mcp.json", text: `{\n  "mcpServers": {\n    "aerscheduler": { "url": "${MCP_URL}" }\n  }\n}` }],
    faqs: [],
  },
  {
    slug: "github-copilot",
    name: "GitHub Copilot in VS Code",
    maker: "GitHub",
    kind: "coding",
    logo: "/ai-platforms/github-copilot.svg",
    color: "#000000",
    summary: "Add AerScheduler to VS Code so GitHub Copilot's agent mode can read and change your AerScheduler data.",
    steps: ["Add the server to .vscode/mcp.json as below.", "Start the server from VS Code's MCP view and sign in to AerScheduler when it asks."],
    code: [{ label: ".vscode/mcp.json", text: `{\n  "servers": {\n    "aerscheduler": { "type": "http", "url": "${MCP_URL}" }\n  }\n}` }],
    faqs: [],
  },
];

export const platformHref = (slug) => `/mcp/${slug}`;
