# Docs Kit

A detachable, own-every-pixel documentation engine — Mintlify-style, but you own the code. MDX
content, token-driven theming, in-browser smart search, and an API playground.

Built with Next.js (App Router) · TypeScript · Tailwind v4 · MDX · Shiki · Orama · Scalar.

## Structure

This is a pnpm workspace. The **engine** is a reusable package with **no project content**; a
**consumer app** supplies content + config + theme and installs the engine.

```
docs-kit/
├─ packages/docs-kit/     ← the engine (published as "docs-kit"): components, theming,
│                            search, MDX rendering, config context. No content.
├─ examples/starter/      ← a consumer app. Its own docs ARE the engine's usage docs.
│                            Only content/ + docs.config.ts + theme tokens are project-specific.
└─ _plinth-docs/          ← Plinth's migrated docs, held to re-add later as a consumer.
```

## Run it

```bash
pnpm install
pnpm dev          # runs examples/starter on :3000
```

## Apply the engine to any project

1. `pnpm add docs-kit` and set `transpilePackages: ['docs-kit']` in `next.config.ts`.
2. Add `docs.config.ts` (name, nav) and `content/*.mdx`.
3. Define theme tokens in `globals.css` (`[data-theme="…"]` blocks) and import `docs-kit/styles.css`.
4. Add the thin route files that call the engine — copy them from `examples/starter/src/app`.

The engine never imports project config: the app passes it via `<DocsConfigProvider>` (client) and
directly to server helpers (`compileDoc`, `getPrevNext`). Content is read from the app's own `content/`.

### Engine API (import from `docs-kit`)

- Components: `TopBar`, `Sidebar`, `TableOfContents`, `Pagination`, `Search`, `ThemeControls`, `ApiPlayground`
- Config: `DocsConfigProvider`, `useDocsConfig`, `getPrevNext`, `flatNav`, types `DocsConfig`/`NavItem`
- Misc: `themeScript`, `getToc`, `THEMES`

### Server helpers (import from `docs-kit/server`)

- `readDoc`, `getAllSlugs`, `compileDoc`, `getToc`

### Search

The engine ships a `docs-kit-search` bin. Wire it in the consumer's `package.json`:
`"prebuild": "docs-kit-search"` — it builds `public/search-index.json` from the app's `content/`.

## Authoring components

`Callout` (+ `Note`/`Warning`/`Info`/`Tip`/`Check` aliases), `Card`/`CardGroup`, `Tabs`/`Tab`,
`CodeGroup`, `Steps`/`Step`, `Accordion`/`AccordionGroup`, `ParamField`/`ResponseField`.

## Publishing note

For workspace/file use the engine consumes as source (via `transpilePackages`). To publish to npm,
add a build step (e.g. tsup) and ship compiled JS + CSS; the exports map already points at `.`,
`./server`, and `./styles.css`.

## Not yet included

- **Ask-AI** (Claude Q&A over the docs) — planned; slots in as an `/api/ask` route + chat widget.
