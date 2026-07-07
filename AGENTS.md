# Repository Guidelines

## Project Structure & Module Organization
This is a React + Vite + TypeScript portal for JDH Design. Application code lives in `src/`:
- `src/pages/` contains route-level views such as `Home`, `GenUI`, `Guidelines`, and detail pages.
- `src/components/` contains shared UI primitives (`Button`, `Card`, `Header`, `DocsLayout`, etc.).
- `src/data/` stores editable content and resource catalogs; prefer updating these files before hard-coding page copy.
- `src/styles/` holds global CSS and design tokens.
Static assets are split between `assets/` for source visuals and `public/` for files served directly. `dist/` is generated build output and should not be edited by hand.

## Build, Test, and Development Commands
Use pnpm for dependency and script management.
- `pnpm install` installs dependencies from `pnpm-lock.yaml`.
- `pnpm dev` starts the local Vite server on `127.0.0.1`.
- `pnpm build` runs TypeScript project checks and creates the production build in `dist/`.
- `pnpm preview` serves the built output locally for final verification.

## Coding Style & Naming Conventions
Follow the existing TypeScript/React style: 2-space indentation, single quotes, no semicolons, and named exports for components. Use PascalCase for components and page files (`SkillDetail.tsx`), camelCase for variables and data exports, and kebab-case for URL paths and anchors. Keep display content in `src/data/` when it is shared, repeated, or likely to change. Reuse existing CSS variables from `src/styles/tokens.css` before adding new color or spacing values.

## Testing Guidelines
There is no dedicated test framework configured yet. Before submitting changes, run `pnpm build` as the required quality gate. For UI changes, also run `pnpm dev` or `pnpm preview` and manually verify key routes: `/`, `/gen-ui`, `/guidelines`, `/skills`, `/components`, and `/research`. If tests are added later, place them next to the related component or page and use descriptive names such as `Header.test.tsx`.

## Commit & Pull Request Guidelines
The current history uses short, descriptive commit messages, for example `Initial JDH Design Portal version`. Continue using imperative, focused messages such as `Add research detail page` or `Update guideline resources`. Pull requests should include a concise summary, changed routes or data files, validation steps (`pnpm build`, visual checks), and screenshots for visible UI changes. Link relevant tasks or issues when available.

## Security & Configuration Tips
Do not commit local secrets, private links, or machine-specific configuration. Keep generated dependency folders such as `node_modules/` out of review, and avoid manual edits to `dist/` unless explicitly publishing static output.
