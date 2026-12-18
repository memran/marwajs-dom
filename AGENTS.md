# AGENTS.md — marwajs-dom

## Commands

```bash
npm run build       # tsc → dist/ (ESM + .d.ts)
npm run clean       # rimraf dist
npm run dev         # tsc -w (watch mode)
npm run lint        # eslint src/**/*.{ts,tsx}
npm run format      # prettier -w "src/**/*.{ts,tsx,md}"
npm test            # vitest run (happy-dom environment)
npm run test:watch  # vitest (watch mode)
npx vitest run src/__tests__/index.test.ts   # single test file
```

## Testing quirks

- Tests live in `src/__tests__/*.test.ts`; `vitest.config.ts` only includes `src/**/*.test.ts`.
- `tsconfig.json` excludes `**/__tests__/**` — the build never typechecks tests.
- Node 26's experimental `localStorage` global shadows happy-dom's, so `store.test.ts` installs an in-memory `Storage` in `beforeEach`. Use `window`/`globalThis` storage in new tests.

## Architecture

- Single package, 4 modules in `src/`: `index.ts` (core `Dom` class wrapping element sets), `fx.ts` (animations), `store.ts` (local/session storage), `net.ts` (fetch client).
- Entry points: `dom()` + `make()` in `index.ts`.
- `fx` is opt-in: call `enableFx()` once to patch `Dom.prototype`. It dynamically imports `./index.js`, so the first call returns `Promise<void>`; later calls return `void`.
- Subpath exports (`./fx`, `./store`, `./net`) map to `dist/` files: adding a module means a `src/` file plus a `package.json` export entry.

## Build quirks

- `tsconfig.json` sets `noEmitOnError: true` — the build fails on type errors.
- `prepare` runs the build on `npm install` / publish.

## Style

- No Prettier config file: defaults apply (double quotes, LF). Don't assume single quotes.
- ESLint: unused vars are errors, but `_`-prefixed args are allowed (`argsIgnorePattern: "^_"`).
- No `console.log` in source code.
