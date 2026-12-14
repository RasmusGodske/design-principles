---
description: Enforcement pages follow one shape; a stack page is written from a proven check or is an honest stub (the idea only). Some rules have full pages.
bump: patch
---

## What changed

Every stack page under `enforcement/` is now either written (a check was built and proven there: approaches with when to pick each, trade-offs and a short sketch, then pitfalls), carried by the README (the rule is enforced the same way in every stack), or an honest stub: the idea in a few sentences and "not written yet", with no code. The snippets that pretended to be guides are gone from the stubs. Role-folder naming (the model of a rule enforced the same way in every stack), declared dependencies, dependency cycles, support never importing a domain, and the public surface have full pages, distilled from checks that were built and proven.

No rule, key or statement changes.

## Why

Most enforcement pages were too thin to be useful: a four-line snippet without context, or one sentence describing a text check that parsing has since replaced. A reader from another project should get the "oh, I could do that" moment from a page, or be told honestly that there is none yet.

## How to migrate

Nothing. A repository's coverage files point at rule keys and are unaffected.

## How to enforce

Nothing changes in what the rules ask; the guides are suggestions. `design-principles show <key>` marks a stub as the idea only.
