// ─────────────────────────────────────────────────────────────────────────────
// docs.config.ts — the ONE file a consuming project edits (besides content/ and
// the theme). Defines site identity + the navigation tree.
// This instance hosts the Plinth docs; nav generated from the original mint.json.
// ─────────────────────────────────────────────────────────────────────────────

export interface NavItem {
  title: string;
  /** Path under content/, without extension. Also the URL: /docs/<slug>. */
  slug: string;
}

export interface NavGroup {
  group: string;
  items: NavItem[];
}

export interface DocsConfig {
  name: string;
  description: string;
  logo: { text: string; emoji?: string };
  nav: NavGroup[];
  social?: { github?: string; x?: string };
  /** OpenAPI spec (served from /public) for the Scalar API playground. */
  apiReference?: { specUrl: string; title?: string };
  /** Available brand themes; the first is the default. See src/theme/themes.ts. */
  themes: string[];
}

export const docsConfig: DocsConfig = {
  name: 'Plinth',
  description: 'Subscription billing for Nigeria — cards, bank transfers, and dunning on Nomba.',
  logo: { text: 'Plinth', emoji: '⚡' },
  nav: [
    {
      group: "Getting Started",
      items: [
        { title: "What is Plinth?", slug: "introduction" },
        { title: "5-minute quickstart", slug: "quickstart" },
        { title: "Sandbox", slug: "sandbox" },
        { title: "How the money flows", slug: "how-money-flows" },
      ],
    },
    {
      group: "Core Concepts",
      items: [
        { title: "Tenants & API keys", slug: "core-concepts/tenants" },
        { title: "Customers", slug: "core-concepts/customers" },
        { title: "Plans & pricing", slug: "core-concepts/plans" },
        { title: "Subscriptions", slug: "core-concepts/subscriptions" },
        { title: "Invoices", slug: "core-concepts/invoices" },
        { title: "Webhooks & events", slug: "core-concepts/webhooks" },
      ],
    },
    {
      group: "Guides",
      items: [
        { title: "Card billing (SaaS-Standard setup)", slug: "guides/card-billing" },
        { title: "Transfer billing (virtual account setup)", slug: "guides/transfer-billing" },
        { title: "Upgrade & downgrade with proration", slug: "guides/plan-changes" },
        { title: "Failed payments: dunning → grace → recovery", slug: "guides/dunning" },
        { title: "Arrears / postpaid billing", slug: "guides/arrears-billing" },
        { title: "Using the test clock", slug: "guides/test-clock" },
        { title: "Receiving webhooks", slug: "guides/receiving-webhooks" },
      ],
    },
    {
      group: "Presets",
      items: [
        { title: "Billing presets", slug: "presets/overview" },
        { title: "SaaS-Standard", slug: "presets/saas-standard" },
        { title: "Lenient", slug: "presets/lenient" },
        { title: "Strict", slug: "presets/strict" },
        { title: "Transfer-First", slug: "presets/transfer-first" },
        { title: "Postpaid / Arrears", slug: "presets/postpaid" },
      ],
    },
    {
      group: "Reference",
      items: [
        { title: "Webhook events catalog", slug: "webhook-events" },
        { title: "Node.js SDK", slug: "sdk" },
        { title: "Changelog", slug: "changelog" },
      ],
    },
  ],
  social: { github: 'https://github.com/' },
  apiReference: { specUrl: '/openapi.yaml', title: 'API Reference' },
  themes: ['plinth', 'aurora'],
};

export default docsConfig;
