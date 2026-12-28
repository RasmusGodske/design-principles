---
type: lookup-reference
title: there-is-always-a-way-in.written-where-it-is-found in Script
description: A small script that reads the page about the way in and fails on a question without an answer. It needs no key.
status: written
---

# there-is-always-a-way-in.written-where-it-is-found in Script

Tried on a page with all its answers, one with an answer missing, one that said "TODO", and one that had not been tried for too long.

## Approaches

### One small script that reads the page

**When to pick it.** Always. It runs on every pull request, and once a day.

**Trade-offs.** It sees that there is an answer, and not whether it is a good one or a true one. That is what trying it is for.

**Sketch.**

```js
import { readFileSync } from 'node:fs';                     // node way-in-check.mjs way-in.md
const QUESTIONS = {
  'who-may-open-it': 'who may open it',       'keys-are-kept': 'where the keys are kept',
  'let-in': 'who may be let in, an agent too?', 'open-to': 'how exposed it is',
  'shut-by': 'what shuts it again',
  'ends-after': 'how long a key lasts',       'also-needs': 'what else it needs, and if that is away',
  'tried-every': 'how often it is tried, in days',
};
const text = readFileSync(process.argv[2], 'utf8');
const answers = topOfThePage(text);                          // the `key: value` lines between the two ---
const problems = Object.entries(QUESTIONS)
  .filter(([key]) => !answers[key] || /^(tbd|todo|\?)$/i.test(answers[key]))
  .map(([key, what]) => `not decided: ${what} (${key})`);

// the page ends with a table: | day | who | how it went |
const worked = [...text.matchAll(/^\| (\d{4}-\d{2}-\d{2}) \|.*\| (worked|failed)[^|]*\|/gm)]
  .filter((row) => row[2] === 'worked').map((row) => row[1]).sort();
const days = worked.length ? Math.floor((Date.now() - Date.parse(worked.at(-1))) / 864e5) : null;
if (days === null) problems.push('it has never been tried, or no try has worked');
else if (!(days <= Number(answers['tried-every']))) problems.push(`last tried ${days} days ago`);   // "twice a year" fails too

for (const problem of problems) console.error(`✗ ${problem}`);
process.exit(problems.length ? 1 : 0);
```

## Pitfalls

- Keep the answers at the top of the page, in a form that a script reads, and the steps below for people. Two files soon say two things.
- It must fail when the page is missing. A check that finds nothing to read, and passes, has checked nothing.
