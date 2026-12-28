---
type: lookup-reference
title: known-stakes.platform-meets-the-most-demanding in Script
description: Compare three pairs of numbers for each system, and name both sides when they do not fit.
status: written
---

# known-stakes.platform-meets-the-most-demanding in Script

## Approaches

### Three comparisons for each system

**When to pick it.** The systems and the platform are declared in files that one run can read. Where they lie in two repositories, each side's run fetches the other's files with access that can only read.

**Trade-offs.** It compares what was written, not what happens. It is as true as the platform's numbers, which is why those must have been tried.

**Sketch.**

```js
for (const [name, said] of systems) {
  const down = said['may-be-down'];
  const ifAllIsLost = said['may-be-down-if-all-is-lost'] ?? down;   // one answer counts for both
  const pairs = [
    ['may-be-down', down, 'back-after-one-server-dies'],
    ['may-be-down-if-all-is-lost', ifAllIsLost, 'back-after-losing-everything'],
    ['may-lose', said['may-lose'], 'backed-up-every'],
  ];
  for (const [what, asks, key] of pairs) {
    if (minutes(platform[key]) > minutes(asks)) {
      fail(`${name} asks for ${what} ${asks}, the platform delivers ${platform[key]} (${key})`);
    }
  }
}
```

## Pitfalls

- Print the pairs that fit as well. The person who wants to take a server away sees how close it is.
- A comparison with a missing answer is neither a pass nor a failure of this rule: report the missing answer, and do not compare with zero.
- Run it for a change to either side. A check that runs only where the systems live never sees the day the platform was made weaker.
