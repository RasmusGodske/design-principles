---
type: lookup-reference
title: 'deep-modules.support-never-imports-domain in Rust'
description: 'Fail on an import from a module under the support group to a module outside it.'
status: written
---

# deep-modules.support-never-imports-domain in Rust

## Approaches

### One path-prefix test over the parsed imports

**When to pick it.** Modules are addressed by a path (`support/runtime/logging`), so "inside support" is a prefix of the path, and the import list is already parsed for the dependency check.

**Trade-offs.** It is three lines on top of that check and has no false alarms. It says nothing about what support modules *contain*: a domain word hidden in a generic name is caught by review, not here.

**Sketch.**

```js
if (moduleName.startsWith('support/') && other !== 'support' && !other.startsWith('support/'))
  problems.push(
    `${file}:${line} support module ${moduleName} uses ${other}, outside support/: ` +
    `support never depends on a domain; if it needs a domain's words it belongs inside that domain`);

if (moduleName.startsWith('support/runtime') &&
    (other.startsWith('support/testing') || other.startsWith('support/development')))
  problems.push(`${file}:${line} runtime support uses ${other}: shipped code never depends on test or dev support`);
```

## Pitfalls

- Put the group itself (`support`) at the lowest level, so that the level check and this check agree about what depends on what.
- Name the way out in the message (move it into the domain). A bare "forbidden import" invites a baseline entry; a message with the fix invites the move.
- The check reads the module's own files only, as the dependency check does; run it from the same loop rather than building the import list twice.
