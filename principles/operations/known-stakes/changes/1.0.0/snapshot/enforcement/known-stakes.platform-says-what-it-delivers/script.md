---
type: lookup-reference
title: known-stakes.platform-says-what-it-delivers in Script
description: Read three numbers and two days from the platform's file, and fail on a missing number or an old trial.
status: written
---

# known-stakes.platform-says-what-it-delivers in Script

## Approaches

### The same script reads the platform's file first

**When to pick it.** Always together with the comparison: it reads the same file.

**Trade-offs.** The day is written by a person, so the check proves that somebody claims to have tried it. If the trial runs by itself, let it write the day and the time it took, and the claim becomes a measurement.

**Sketch.**

```js
const platform = answersAtTheTopOf('platform/stakes.md');
const numbers = ['back-after-one-server-dies', 'back-after-losing-everything', 'backed-up-every'];
for (const key of numbers) {
  if (minutes(platform[key]) === null) fail(`the platform: "${key}" is not a number: ${platform[key]}`);
}
for (const key of ['one-server-tried', 'everything-tried']) {
  const days = daysSince(platform[key]);
  if (Number.isNaN(days)) fail(`the platform: "${key}" is not a date, so its number is a guess`);
  else if (days > 180) fail(`the platform: "${key}" is more than 180 days ago`);
}
```

## Pitfalls

- An old trial starts failing on a day when nobody changed anything, and then it stops whichever pull request comes first. Run this part on a schedule too, and tell the owner some weeks before.
- Give the check the day as an input, or its own tests start failing with time.
