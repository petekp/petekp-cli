# petekp

A terminal portfolio for Pete Petrash. Run it with no install:

```sh
npx petekp
```

Arrow keys (or `j`/`k`) move between **about · work · experience · contact**. Press `q` to quit. Piping the output (e.g. `npx petekp | cat`) prints every section at once.

## Make it yours

Everything you see lives in one file: [`src/content.ts`](src/content.ts). Edit the strings there — bio, projects, experience, contact links — then rebuild. You never need to touch the React/Ink components.

Colors and the gradient live in [`src/theme.ts`](src/theme.ts).

## Develop

```sh
npm run dev        # run live from source (interactive in a real terminal)
npm test           # smoke-test the interactive navigation
npm run typecheck  # tsc --noEmit
npm run build      # bundle to dist/cli.js
```

## Publish

```sh
npm login
npm publish        # runs the build automatically via prepublishOnly
```

Once published, anyone can run `npx petekp`.

## How it's built

- **[Ink](https://github.com/vadimdemedes/ink)** — React for the terminal. The UI is plain components in `src/components/`.
- **[ink-gradient](https://github.com/sindresorhus/ink-gradient)** for the hero wordmark, **[ink-link](https://github.com/sindresorhus/ink-link)** for clickable contact links.
- **[tsup](https://tsup.egoist.dev/)** bundles `src/cli.tsx` → a single `dist/cli.js` with a `#!/usr/bin/env node` shebang.
