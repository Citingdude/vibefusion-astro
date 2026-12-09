# Vibefusion website

The Vibefusion marketing site, built with [Astro](https://astro.build) and Tailwind CSS and served with the Node adapter.

Business, brand and content decisions are in [docs/business-context.md](docs/business-context.md). Editable site content (prices, packages, projects, FAQ, contact details) lives in `src/data/site.ts`.

## Development

Requires Node `>=22.12.0` and pnpm.

| Command          | Action                                      |
| :--------------- | :------------------------------------------ |
| `pnpm install`   | Install dependencies                        |
| `pnpm dev`       | Start the dev server at `localhost:4321`    |
| `pnpm build`     | Build the production site to `./dist/`      |
| `pnpm preview`   | Preview the build locally                   |
| `pnpm lint`      | Lint with ESLint                            |
| `pnpm typecheck` | Type-check with `astro check`               |
