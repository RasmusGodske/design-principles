---
type: binding-rule
title: Vue framework examples for Shells and Page Layouts
description: Shells and page layouts in Vue with Inertia and a Laravel backend - a page that wraps itself in its shell against one that names it, how the page hands the shell its breadcrumbs, a typed helper for that, and a page layout with a typed variant. Explains the syntax for someone who has not used it before.
---

# Vue framework examples for Shells and Page Layouts

This page is for Vue with [Inertia](https://laravel.com/inertia/docs/layouts), the usual pair with a Laravel backend. In that setup the server decides which page to show and sends its data, and Inertia swaps one Vue page for the next without reloading the browser.

**A word to watch:** Inertia says *layout* for what this principle calls the *shell*. So `layout:` in the code below names a shell. The page layout is an ordinary component inside the page.

## Before: the page wraps itself in the shell

```vue
<!-- pages/BookPage.vue -->
<script setup lang="ts">
import AppShell from '../shells/AppShell.vue';

defineProps<{ book: { title: string } }>();
</script>

<template>
    <AppShell :breadcrumbs="[{ name: 'Books', href: '/books' }, { name: book.title }]">
        <h1>{{ book.title }}</h1>
        ...
    </AppShell>
</template>
```

It looks right, and it shows the right thing. But the shell is *inside* the page. When Inertia swaps this page for the next one, the shell goes with it, and the next page builds a new one. The menu is back at the top, and everything the shell had fetched or remembered is gone.

## After: the page says which shell it wants

```vue
<!-- pages/BookPage.vue: the connected page. It names the shell and passes the data on. -->
<script setup lang="ts">
import AppShell from '../shells/AppShell.vue';
import { inShell } from '../shells/inShell';
import BookPurePage from './BookPurePage.vue';

interface BookPageData { book: { title: string } }

const props = defineProps<BookPageData>();

defineOptions({
    layout: inShell(AppShell, (page: BookPageData) => ({
        breadcrumbs: [{ name: 'Books', href: '/books' }, { name: page.book.title }],
    })),
});
</script>

<template>
    <BookPurePage v-bind="props" />
</template>
```

Read it from the top:

- `defineProps` says what data the server sends to this page: a book with a title.
- `defineOptions({ layout: ... })` is a note on the page, for Inertia to read: "show me inside this shell". The page no longer draws the shell. Inertia draws it, outside the page.
- The part after `AppShell` is a small function. It gets the page's data and returns what the shell needs to know, here the breadcrumbs.
- `v-bind="props"` hands all the page's data on.

When the next page names the same shell, Inertia keeps the one it has and only gives it new breadcrumbs. This is called a persistent layout.

```vue
<!-- pages/BookPurePage.vue: the pure page. Its outermost element is the page layout. -->
<script setup lang="ts">
import DeleteBookButton from '../components/DeleteBookButton.vue';
import EntityPageLayout from '../page-layouts/EntityPageLayout.vue';

defineProps<{ book: { title: string } }>();
</script>

<template>
    <EntityPageLayout :title="book.title">
        <template #actions><DeleteBookButton /></template>
        ...
    </EntityPageLayout>
</template>
```

So the split between a connected and a pure page gets a plain meaning: **the connected page names the shell, and the pure page starts with the page layout.** The pure page can be shown and tested with no shell and no server.

## The helper `inShell`

Inertia also takes `layout: [AppShell, { breadcrumbs: ... }]` without any helper, but nothing checks it: `{ breadcrumbs: 42 }` passes the type check. This small function closes that:

```ts
// shells/inShell.ts
import type { AllowedComponentProps, Component, ComponentCustomProps, VNodeProps } from 'vue';

// What a shell asks for: its own props, without the ones every Vue component has.
type ShellProps<Shell> = Shell extends new (...args: never[]) => { $props: infer Props }
    ? Omit<Props, keyof VNodeProps | keyof AllowedComponentProps | keyof ComponentCustomProps>
    : never;

// Anything the shell did not ask for is an error, so a misspelled name is caught.
type NothingElse<Given, Wanted> = Given & Record<Exclude<keyof Given, keyof Wanted>, never>;

export function inShell<Shell extends Component, Page, Given extends ShellProps<Shell>>(
    shell: Shell,
    shellProps: (page: Page) => NothingElse<Given, ShellProps<Shell>>,
) {
    return (page: Page): [Shell, Given] => [shell, shellProps(page)];
}
```

The type check then refuses:

| Written on the page | Why it is refused |
|---|---|
| `breadcrumbs: 42` | wrong type |
| nothing at all | `breadcrumbs` is missing |
| `notise: 'Closed today'` | the shell has `notice`, not `notise` |
| `page.book.titel` | the book has no such field |

Two things it does not see: a misspelled *optional* name deeper down (`hreff` inside a breadcrumb), and a page whose function describes other data than its `defineProps`. Use one named type for both, as above.

## A page layout with a typed variant

```vue
<!-- page-layouts/IndexPageLayout.vue -->
<script setup lang="ts">
type Variant = 'plain' | 'tabs' | 'figures-on-top';

withDefaults(defineProps<{ title: string; variant?: Variant }>(), { variant: 'plain' });
</script>
```

`<IndexPageLayout title="Books" variant="figures-on-top">` passes, and `variant="figures"` fails the type check. A new variant is then a change to this file and to its guide, never something a page does by itself.

## When the shell starts to stay

A shell that was built again for every page could be careless. One that stays cannot:

- **What it read once, it keeps.** If the shell read the member's name when it was built, it shows the old name after you switch account. Read such things as props or as computed values, and try signing out and switching account on purpose.
- **It also gets the page's own data.** Inertia hands the shell everything the page got, and what `inShell` returns goes on top. An optional prop that you leave out is filled in by page data with the same name. Give the shell's props names that a page would not use.
- **Two shells still swap.** Moving from a page in one shell to a page in another builds the new one. That is right.

## How far this was tried

With Inertia 3.3, Vue 3.5 and vue-tsc 3.2. The types were run on right and wrong pages, and gave the answers above. That the shell stays was tried with Inertia's own code in a simulated browser: wrapped, the shell was built twice for two pages; named, once, and the menu was the same element afterwards. It has not been run in a real browser.
