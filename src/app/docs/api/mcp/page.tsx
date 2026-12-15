import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { CodeBlock } from "@/components/api-docs";
import { faqJsonLd } from "@/lib/seo";
import { API_BASE_URL } from "@/lib/openapi";
import { SITE_NAME, OG_DEFAULTS } from "@/lib/site";
import { getPlatform, platformHref } from "@/lib/ai-platforms";
import { MCP_GENERIC_TOOLS, MCP_TOOL_COUNT, getMcpToolGroups } from "@/lib/mcp-tools";

/*
 * How to connect an AI app to the AerScheduler MCP server, one section per client.
 *
 * The server lives in server/src/mcp and server/src/oauth; what this page says about it
 * (OAuth with dynamic registration, one-hour access tokens, rotating refresh tokens, the
 * generic tools, the things it refuses) is read off that code. The client steps were
 * checked against each vendor's own documentation on 2026-12-05; their menus move, so
 * the steps name the screen loosely and lead with the URL, which does not.
 */

const MCP_URL = `${API_BASE_URL}/mcp`;

/** Plain words for the server's general tools. A new or renamed one fails the build here. */
const GENERIC_TOOL_WORDS: Record<string, string> = {
  find_operations: "search the operations you may use, by keyword or area.",
  describe_operation: "the description and input schema of one operation.",
  call_operation: "call any of them by operationId.",
  upload_file: "upload a file (receipt, aircraft paper, medical, or photo) to a presigned AerScheduler S3 URL.",
  switch_organization: "switch an OAuth connection to another organization you belong to, or to personal pilot mode, without reconnecting.",
};
for (const g of MCP_GENERIC_TOOLS) {
  if (!GENERIC_TOOL_WORDS[g.name]) throw new Error(`[mcp docs] no words for the general tool ${g.name}`);
}

export const metadata: Metadata = {
  title: "MCP Server Setup: Connect an AI Agent",
  description: `Connect ChatGPT, Claude, Gemini, Grok Bot, Instaclaw, OpenClaw, Cursor, VS Code or Claude Code to the ${SITE_NAME} MCP server at ${MCP_URL}. Sign in with OAuth or use an API key.`,
  alternates: { canonical: "/docs/api/mcp" },
  openGraph: {
    ...OG_DEFAULTS,
    title: `Connect an AI agent to ${SITE_NAME}`,
    description: `Setup steps for ChatGPT, Claude, Gemini, Cursor and more. Server URL: ${MCP_URL}`,
    url: "/docs/api/mcp",
    type: "article",
  },
};

const FAQS = [
  {
    q: "What is the AerScheduler MCP server URL?",
    a: `${MCP_URL}. It speaks MCP over Streamable HTTP and signs people in with OAuth 2.1.`,
  },
  {
    q: "Do I need an API key?",
    a: "No. AI apps that support OAuth (ChatGPT, Claude, Gemini, Grok Bot, Instaclaw, OpenClaw, Cursor, VS Code, Claude Code) open an AerScheduler page where you sign in and approve. An API key is for an agent you run yourself, with no person to sign in.",
  },
  {
    q: "Which operations can the agent use?",
    a: "Every operation in the AerScheduler REST API that your roles allow, under the same operationId as the API reference. Deleting your account or organization is never available to an agent.",
  },
  {
    q: "How do I disconnect an AI app?",
    a: "In AerScheduler, open Profile & account, then Security, and choose Disconnect next to it. It stops working on its next request.",
  },
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  const platform = getPlatform(id);
  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-10">
      <h2 className="text-2xl font-semibold tracking-tight text-brand-surface">{title}</h2>
      {platform ? (
        <p className="mt-1 text-sm">
          <Link href={platformHref(platform.slug)} className="font-medium text-primary underline-offset-4 hover:underline">
            Step by step: AerScheduler in {platform.name}
          </Link>
        </p>
      ) : null}
      <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground [&_strong]:text-foreground">{children}</div>
    </section>
  );
}

const CLIENTS = [
  ["claude", "Claude"],
  ["chatgpt", "ChatGPT"],
  ["gemini", "Gemini"],
  ["muse", "Muse"],
  ["openclaw", "OpenClaw"],
  ["instaclaw", "Instaclaw"],
  ["grok-bot", "Grok Bot"],
  ["claude-code", "Claude Code"],
  ["cursor", "Cursor"],
  ["github-copilot", "VS Code"],
  ["api-key", "With an API key"],
] as const;

export default function McpDocsPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQS)} />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <Breadcrumbs
          items={[
            { name: "API documentation", href: "/docs/api" },
            { name: "Connect an AI agent", href: "/docs/api/mcp" },
          ]}
        />
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-brand-surface sm:text-5xl">Connect an AI agent</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          The {SITE_NAME} MCP server lets ChatGPT, Claude, Gemini, Cursor or any other MCP client work in {SITE_NAME} as
          you. It is the whole{" "}
          <Link href="/docs/api" className="font-medium text-foreground underline-offset-4 hover:underline">
            {SITE_NAME} API
          </Link>
          , included in every plan.
        </p>

        <CodeBlock label="Server URL" code={MCP_URL} />

        <nav aria-label="Clients" className="mt-8 flex flex-wrap gap-2">
          {CLIENTS.map(([id, name]) => (
            <a key={id} href={`#${id}`} className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground hover:text-foreground">
              {name}
            </a>
          ))}
        </nav>

        <Section id="how" title="How connecting works">
          <p>
            Add the server URL to your AI app. The first time it connects, it opens an {SITE_NAME} page in your browser.
            Sign in, or choose <strong>Create an account</strong> if you are new, pick the organization, and choose{" "}
            <strong>Allow</strong>. You are sent back to the app and it is connected.
          </p>
          <p>
            Under the app&rsquo;s name, that page says who stands behind it. <strong>Published by claude.ai</strong> (or
            vscode.dev, and so on) means the app publishes its details on its own website and {SITE_NAME} read them from
            there. <strong>Unverified app</strong> means the app registered itself and could have chosen any name. The page
            also shows where approving sends you; an app on your own computer gets an extra warning, because any program
            there could borrow a known app&rsquo;s name. Only approve an app you just started connecting from yourself.
          </p>
          <p>
            The app then acts as you, in that organization, with your roles. It is shown only the operations your roles
            allow, every request is checked the same way the console checks it, and it can never change your password,
            create API keys, or delete your account or organization.
          </p>
          <p>
            New organization? After you approve, ask the assistant to set things up: &ldquo;Add N172SP, a Cessna 172S at
            $165 an hour wet, based at KAPA, and invite my instructor Sam at sam@example.com.&rdquo;
          </p>
          <p>
            Students and renters can ask about themselves in their own words: &ldquo;When is my next flight?&rdquo;,
            &ldquo;What do I owe, and send me the link to pay it&rdquo;, &ldquo;What lesson am I on and what&rsquo;s
            next?&rdquo;, &ldquo;Am I current to rent the 172?&rdquo;, &ldquo;Move my Thursday flight an hour later.&rdquo;
            Instructors can ask &ldquo;Which of my students haven&rsquo;t flown in two weeks?&rdquo;, &ldquo;Which
            flights do I still need to grade?&rdquo;, &ldquo;Grade Jordan&rsquo;s lesson 7 from this morning, satisfactory, and
            sign it&rdquo; or &ldquo;What does Jordan have left before the stage check?&rdquo; One tool,{" "}
            <code>getMySummary</code>, answers most of these in a single call. The tools tell an assistant to read the grades back
            before it signs, because a signed lesson is frozen.
          </p>
          <p>
            Technicians can ask &ldquo;What&rsquo;s due on the fleet in the next 50 hours?&rdquo; or &ldquo;Which ADs on N172SP
            still need review?&rdquo;; dispatchers &ldquo;Which of yesterday&rsquo;s flights aren&rsquo;t closed out?&rdquo; or
            &ldquo;Ground Sam, his medical expired.&rdquo; Everyone can ask &ldquo;Any new messages?&rdquo; or &ldquo;Tell my
            instructor I&rsquo;ll be ten minutes late&rdquo;: messages go out as you, so the tools tell the assistant to read them back first.
            Messages are for a person&rsquo;s own connection only, never an API key.
          </p>
        </Section>

        <Section id="claude" title="Claude">
          <p>
            In Claude on the web or the desktop app, open <strong>Connectors</strong> (under Customize or Settings), choose{" "}
            <strong>Add custom connector</strong>, name it {SITE_NAME}, paste the server URL and choose <strong>Add</strong>.
            Then choose <strong>Connect</strong> and sign in. On Team and Enterprise plans an owner adds it under
            Organization settings first.
          </p>
        </Section>

        <Section id="chatgpt" title="ChatGPT">
          <p>
            In ChatGPT, add a custom MCP server or connector (in Settings, under Apps, Connectors or Plugins depending on
            your version; some plans need <strong>Developer mode</strong> turned on first, and workspace admins may have to
            allow it). Paste the server URL, choose <strong>OAuth</strong> for authentication, and save. ChatGPT opens the{" "}
            {SITE_NAME} sign-in page; approve, then turn the connector on in a chat.
          </p>
        </Section>

        <Section id="gemini" title="Gemini">
          <CodeBlock label="Add the server" code={`gemini mcp add --transport http aerscheduler ${MCP_URL}`} />
          <p>
            Or add it to <code>~/.gemini/settings.json</code> by hand. Start Gemini and run <code>/mcp</code>; it opens
            the sign-in page the first time.
          </p>
          <CodeBlock
            label="~/.gemini/settings.json"
            code={`{
  "mcpServers": {
    "aerscheduler": { "httpUrl": "${MCP_URL}" }
  }
}`}
          />
        </Section>

        <Section id="muse" title="Muse (Meta)">
          <p>
            Ask Muse to add a custom connector for AerScheduler at the server URL, using OAuth sign-in, and sign in
            when it asks. Muse builds custom connectors from a request in chat; Meta does not review them.
          </p>
        </Section>

        <Section id="openclaw" title="OpenClaw">
          <p>
            Ask your OpenClaw agent to add the AerScheduler MCP server at the server URL, then open the sign-in link it
            gives you. For an agent with nobody at a browser, use an API key (below).
          </p>
        </Section>

        <Section id="instaclaw" title="Instaclaw">
          <p>
            Text or message your Instaclaw agent to add the AerScheduler MCP server at the server URL (or add it in your
            agent&rsquo;s MCP settings), then open the sign-in link it sends back. For unattended tasks without a browser,
            use an API key (below).
          </p>
        </Section>

        <Section id="grok-bot" title="Grok Bot">
          <p>
            Ask Grok Bot to add a custom MCP server named AerScheduler at the server URL (or add it in your workspace
            connectors), then approve the sign-in prompt to connect your organization.
          </p>
        </Section>

        <Section id="claude-code" title="Claude Code">
          <CodeBlock label="Add the server" code={`claude mcp add --transport http aerscheduler ${MCP_URL}`} />
          <p>
            Then run <code>/mcp</code> in Claude Code and choose AerScheduler to sign in.
          </p>
        </Section>

        <Section id="cursor" title="Cursor">
          <CodeBlock
            label="~/.cursor/mcp.json"
            code={`{
  "mcpServers": {
    "aerscheduler": { "url": "${MCP_URL}" }
  }
}`}
          />
          <p>Cursor shows a sign-in prompt for the server in its MCP settings.</p>
        </Section>

        <Section id="github-copilot" title="VS Code">
          <CodeBlock
            label=".vscode/mcp.json"
            code={`{
  "servers": {
    "aerscheduler": { "type": "http", "url": "${MCP_URL}" }
  }
}`}
          />
        </Section>

        <Section id="api-key" title="With an API key">
          <p>
            For an agent you run yourself, with nobody there to sign in, send an{" "}
            <Link href="/docs/api#quickstart" className="font-medium text-foreground underline-offset-4 hover:underline">
              API key
            </Link>{" "}
            as a bearer token instead. The agent then has exactly the roles the key holds.
          </p>
          <CodeBlock
            label="Claude Code, with a key"
            code={`claude mcp add --transport http aerscheduler ${MCP_URL} \\
  --header "Authorization: Bearer $AERSCHEDULER_KEY"`}
          />
        </Section>

        <Section id="tools" title="Tools">
          <p>
            {`The ${MCP_TOOL_COUNT} jobs people ask an agent for most`} have a tool of their own, named after the API operation it
            calls, so the agent can do them in one step. Each person&rsquo;s agent is shown only the tools their roles allow.
            Each name links to the operation in the{" "}
            <Link href="/docs/api" className="font-medium text-foreground underline-offset-4 hover:underline">
              API reference
            </Link>
            , which lists its inputs.
          </p>
          {getMcpToolGroups().map((group) => (
            <div key={group.name}>
              <h3 className="mt-6 text-base font-semibold text-foreground">{group.name}</h3>
              <div className="mt-2 overflow-x-auto">
                {/* Fixed columns, so the tables under each heading line up. */}
                <table className="w-full min-w-[34rem] table-fixed border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="w-[38%] py-2.5 pr-4 font-semibold text-foreground">Tool</th>
                      <th className="w-[37%] py-2.5 pr-4 font-semibold text-foreground">What it does</th>
                      <th className="py-2.5 font-semibold text-foreground">Who sees it</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.tools.map((t) => (
                      <tr key={t.name} className="border-b border-border/70 last:border-0 align-top">
                        <td className="py-2.5 pr-4">
                          <Link href={t.href} className="break-all font-mono text-[13px] text-foreground underline-offset-4 hover:underline">
                            {t.name}
                          </Link>
                        </td>
                        <td className="py-2.5 pr-4 text-muted-foreground">{t.summary}</td>
                        <td className="py-2.5 text-muted-foreground">{t.audience}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <p className="mt-6">
            &ldquo;Everyone&rdquo; means every member of the organization. A tool still answers only with what that person may
            see: a student&rsquo;s agent gets that student&rsquo;s own balance and invoices, nobody else&rsquo;s.
          </p>
          <h3 className="mt-6 text-base font-semibold text-foreground">Everything else in the API</h3>
          <p>Every other operation a person may use is reached with three general tools:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            {MCP_GENERIC_TOOLS.map((g) => (
              <li key={g.name}>
                <code>{g.name}</code>: {GENERIC_TOOL_WORDS[g.name]}
              </li>
            ))}
          </ul>
          <p>
            Inputs are the operation&rsquo;s path and query parameters by name, with the request body under{" "}
            <code>body</code>, exactly as the{" "}
            <Link href="/docs/api" className="font-medium text-foreground underline-offset-4 hover:underline">
              API reference
            </Link>{" "}
            describes them. Lists return 50 rows unless the agent asks for more. File uploads are not available over MCP.
          </p>
        </Section>

        <Section id="oauth" title="For client developers">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              Protected resource metadata: <code>{API_BASE_URL}/.well-known/oauth-protected-resource/mcp</code>
            </li>
            <li>
              Authorization server metadata: <code>{API_BASE_URL}/.well-known/oauth-authorization-server</code>
            </li>
            <li>Authorization code with PKCE (S256 only), scope <code>mcp</code>.</li>
            <li>
              Client ID Metadata Documents: use the https URL of your client metadata document as the{" "}
              <code>client_id</code> and skip registration (<code>client_id_metadata_document_supported</code> is true). We read
              it with no redirects followed, up to 5 kB, and keep it for its <code>Cache-Control</code> max-age, held between 5
              minutes and a day. Public clients only: <code>token_endpoint_auth_method</code> <code>none</code>.
            </li>
            <li>Dynamic client registration (RFC 7591) works too.</li>
            <li>Access tokens last an hour; refresh tokens rotate on every use and last 90 days.</li>
            <li>Stateless Streamable HTTP: one JSON-RPC request per POST, answered with JSON.</li>
          </ul>
        </Section>

        <Section id="faq" title="Questions">
          <dl className="space-y-5">
            {FAQS.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-foreground">{f.q}</dt>
                <dd className="mt-1">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </article>
    </>
  );
}
