---
type: binding-rule
title: Vue framework examples for Decide Once
description: One way to keep and enforce UX decisions in Vue with TypeScript - the list as a typed file, a page that points to its decisions beside its purpose, a dialog that only accepts the situations it is the answer to, what a script looks up, and what none of it can see.
---

# Vue framework examples for Decide Once

One way to do it with Vue and TypeScript, to show that it can be done with little. The names are invented, and nothing here is required. The types below have been tried and fail as described. The script is an idea that nobody has built yet.

## The list is a file that code can read

```ts
// ux-decisions/uxDecisions.ts
export const screens = ['wide', 'phone'] as const;

export const uxDecisions = {
    'form-placement': {
        decides: 'where a form opens',
        covers: 'forms for adding or changing something',
        doesNotCover: 'search fields and filters',
        situations: {
            small: {
                when: 'up to three fields',
                answers: { wide: 'dialog', phone: 'bottom-sheet' },
            },
            large: {
                when: 'more than three fields',
                answers: { wide: 'page', phone: 'page' },
            },
        },
    },
} as const;
```

People read the same file, or a page made from it. The answers can be longer texts; here they are short names, so that a component can be matched with them.

## A page points to its decisions beside its purpose

```vue
<!--
Purpose: Copies of a book
Who: a librarian at the desk.
Job: keep the copies of one book in order.
UX decisions: collection-display.can-grow, form-placement.small
-->
```

A script reads the line that begins with `UX decisions:` in every page and looks up each key. For `form-placment.small` it says which file, which key, and which one on the list is closest. The same script, asked for `form-placement.small`, prints every page that points to it.

## A shared component asks which decision it is used for

```vue
<!-- components/FormDialog.vue -->
<script setup lang="ts">
import type { SituationsAnsweredBy } from '../ux-decisions/types';

defineProps<{ uxDecision: SituationsAnsweredBy<'dialog'> }>();
</script>
```

```vue
<FormDialog ux-decision="form-placement.small">
    ...
</FormDialog>
```

`SituationsAnsweredBy<'dialog'>` is a type made from the list: every situation with `dialog` among its answers.

```ts
// ux-decisions/types.ts
import type { uxDecisions } from './uxDecisions';

type List = typeof uxDecisions;

export type SituationsAnsweredBy<Answer extends string> = {
    [Question in keyof List & string]: {
        [Situation in keyof List[Question]['situations'] & string]: List[Question]['situations'][Situation] extends { answers: infer Answers }
            ? Answer extends Answers[keyof Answers]
                ? `${Question}.${Situation}`
                : never
            : never;
    }[keyof List[Question]['situations'] & string];
}[keyof List & string];
```

It is written once and looks worse than it is: go through every question and every situation in it, and keep the key if the answer is among its answers.

So this component can be used for `form-placement.small`, and for nothing else on the list above. Three mistakes fail when the types are checked:

- the property is left out;
- the key is misspelt;
- the key is `form-placement.large`, whose answer is a page.

The last is the interesting one. When the library changes the answer for small forms to something else, `dialog` disappears from the list, and every place that uses this component fails until it is changed. The change finds its own places.

A component that is only used on one screen takes the full key, such as `form-placement.small@phone`. The type above does not make those; it needs a sibling that goes one step further, into the answers, and puts the screen after the `@`.

## What none of this can see

- **Whether the situation is true.** No type knows that a list can grow. A script can count the fields between the tags of a form, and be fooled by a component that holds three of them.
- **A choice nobody named.** A form that unfolds in the page, made of plain fields, uses no component that asks. The rule that pages are built from the shared components catches some of it.
- **Whether the page looks like the answer.**

Those are for a reviewer with a picture of the page.
