---
type: lookup-reference
title: known-stakes.two-answers-in-writing in Script
description: Walk the folders of what is declared to run, and read two answers from the stakes file in each.
status: written
---

# known-stakes.two-answers-in-writing in Script

## Approaches

### One script over the folders of what runs

**When to pick it.** One folder holds one folder per system, as a deployment repository usually does. It needs nothing but the files, so it runs in seconds in every pull request.

**Trade-offs.** It knows about the systems that have a folder. Something started by hand is not seen, and finding that is the work of a check on the running platform.

**Sketch.**

```js
const MINUTES = { m: 1, h: 60, d: 1440, w: 10080 };
function minutes(answer) {
  if (answer === 'everything') return Infinity;
  if (answer === 'nothing') return 0;
  const m = /^(\d+)\s*([mhdw])$/.exec(answer ?? '');
  return m ? Number(m[1]) * MINUTES[m[2]] : null;
}

const systems = foldersIn('systems');
if (systems.length === 0) fail('no systems found: is that the right folder?');
for (const name of systems) {
  const file = `systems/${name}/stakes.md`;
  if (!exists(file)) { fail(`${name}: runs here and has no stakes.md`); continue; }
  const said = answersAtTheTopOf(file);
  for (const key of ['may-be-down', 'may-lose']) {
    if (minutes(said[key]) === null) fail(`${name}: "${key}" is not an answer: ${said[key]}`);
  }
}
```

## Pitfalls

- Start from the folders of what runs, not from the stakes files. A search for the files finds every system except the ones without a file.
- No systems found is a failure. A renamed folder otherwise turns the check green for good.
- A line at the top that cannot be read must stop the check. Skipped in silence, a misspelt field reads as a missing one, or worse, as an older one.
- Say in the message which forms are accepted. Whoever reads it is writing the file for the first time.
