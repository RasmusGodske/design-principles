---
type: binding-rule
title: Vue framework examples for Component Packages
description: The layers as an npm workspace package and a path alias, a component folder in Vue and TypeScript, and the lint, type and test setup that enforces purity.
---

# Vue framework examples for Component Packages

## Layout

```
packages/generic-components/            ← an npm workspace; imported as @generic/primitives/button
├── package.json                        ← every third-party package its files import
├── eslint.config.js, tsconfig.json, vitest.config.ts   ← its own; none knows the app's `@/` alias
├── lint/                               ← its own lint rules and its shape-check script
├── ui/                                 ← private vendor parts, never imported from outside
└── primitives/ patterns/ shells/ lib/ testing/ …

resources/js/domain/         ← imported as @domain/modules/invoicing/public/invoice-card
├── modules/<module>/
│   ├── public/                         ← what other modules may import
│   ├── components/<component>/
│   ├── pages/                          ← whole pure pages (InvoicePurePage.vue)
│   └── composables/
└── generated/                          ← backend-generated types and enums; private

resources/js/connected/modules/<module>/pages/InvoiceRoutedPage.vue   ← twin: loads data, renders the pure page
resources/js/legacy/modules/<module>/…                                ← shrinking, listed
```

## A component folder

```
primitives/button/
├── index.ts               ← the public surface
├── Button.vue
├── button.styles.ts       ← private
├── Button.fixtures.ts     ← typed against the props
├── Button.harness.ts      ← renders it, finds its parts (Testing Library)
├── Button.test.ts
└── page + examples/       ← the component page and one .vue file per example
```

## Enforcement

- **Purity:** `no-restricted-imports` in the package's `eslint.config.js` (the app alias, the domain package, `axios`, the router, the route helper); the package's `tsconfig.json` and `vitest.config.ts` have no alias for the app, so an import of it fails to resolve.
- **Imports through the index:** `no-restricted-imports` patterns for `**/components/*/*` in the app, plus a small script inside the package.
- **Layer direction and mirror checks:** scripts run by `npm run lint`.
- **Pages:** a Vitest test mounts every example with its fixtures and asserts it renders and has no accessibility violations.
- **Link injection:** a composable `useLink()` provides the framework's link component by `provide`/`inject`; the package ships a stand-in for tests.
