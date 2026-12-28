---
type: lookup-reference
title: there-is-always-a-way-in.tried-on-a-schedule in Script
description: The same small script as for the page reads the list of tries, and fails when the last one that worked is too old.
status: written
---

# there-is-always-a-way-in.tried-on-a-schedule in Script

Tried with a list that was new enough, one that was too old, and one without a try that worked.

## Approaches

### One small script that reads the page

**When to pick it.** Always, once a day. When it fails, it opens an issue, and goes on until somebody has tried.

**Trade-offs.** Somebody can write a line without having tried. Where that matters, let the script of the way in propose the line itself when it ends.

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

- Run it on a schedule and not only on pull requests. A repository where nothing happens is where this grows old.
- "Twice a year" is not a number, and a comparison with it is never true. Written the other way round, the check passed such a page without a word.
- Count only tries that worked. A list whose only line is from the day it failed looks alive.
- Let the one who tries it be another person each time, with the page and nothing else. The one who wrote it does the missing step without noticing.
