---
type: concept-explainer
title: Anything Can Be Rebuilt
description: The platform and every system on it can be built again on empty servers from the repository, the store of secrets and the copies of the data, and that is rehearsed on a schedule and timed. Open when setting up a platform, when adding something it cannot start without, when moving a system to another place, or when asking how long it takes to come back after losing everything.
---

# Anything Can Be Rebuilt

> **If every server were gone tonight, what runs on them could be built again from what lies elsewhere, and somebody has tried.**

Start with a story. A library's servers are gone one morning: the provider has closed the account, by mistake. Nobody panics. Everything is described in a repository, and the data is copied to another provider every minute. "Three hours," says the page about it.

It takes four days. The network between the servers had been made in the provider's own pages, two years ago. The key that opens the store of secrets was kept in the store of secrets. To sign in to the repository one needed the library's own sign-in, which ran on the servers that were gone. And the company that sends their letters takes mail only from the old addresses, and answers on weekdays.

All four were known to somebody. None of them was written down, because nobody had ever needed them all on the same day.

## Two ways back

| | The data | What runs |
|---|---|---|
| Lost by | a clean-up that deletes too much | a closed account, a broken platform, a break-in after which nothing there can be trusted |
| Comes back by | restoring a copy to a chosen moment | building it again |
| Comes from | the copies, off-site | the repository, and the secrets |
| The principle | [Any Moment Can Be Restored](../any-moment-can-be-restored/README.md) | this one |

After losing everything, both are needed: first what runs, and then the data put into it. A platform itself has nothing to restore. If something on it can only be restored and not built again, it is data, or it should have been described.

## The rules

### What it is built from

1. **Everything that runs can be built again from the repository, the store of secrets and the copies of the data.** Three places, and no fourth. What somebody remembers is a fourth.
2. **Nothing that a rebuild needs lives on what is rebuilt.** Not the repository, not the store, not the copies, and not the sign-in to any of them. A circle is only seen on the day it closes.
3. **What a rebuild needs from the outside is written on a list.** Accounts, addresses that others have been told, names that must point somewhere new, who can order servers. Each with whom to ask, and how long they take. The list can be read while everything is down.

### How it is done

4. **The steps of a rebuild are carried out by a program.** A page with steps is out of date after a month, and is read by somebody tired. What a person must do is a short part, and the program says when.
5. **A rebuild is finished when a written check has passed.** It asks what a user would ask: does it answer, can one sign in, can what was saved before be read?
6. **One system can be built again alone, somewhere else.** Then moving it, trying it out and giving it to somebody else are all the same small thing.

### Knowing that it works

7. **The whole rebuild is rehearsed on a schedule.** How often follows the stakes: every month for what people's money depends on, twice a year for most.
8. **A rehearsal happens in an empty place that cannot reach what is in use.** A rebuild that finds its way to the real database, or tells the world its new address, is an accident with good intentions.
9. **The platform promises no shorter time than its last rehearsal took.** Not the time somebody hoped for. When it grows past what the systems were promised, that is a finding like any other.

## An example

```
rehearsal, first Monday of the month, in an empty account

   0 min  three empty servers
   6 min  the process that applies the repository
   7 min  handed over: the first key. Pointed at the repository
  19 min  everything described is there: 6 systems
  41 min  the data of 4 systems is put back (2 need none)
  43 min  the check: 6 answer, a test sign-in works, an old letter can be read
  44 min  removed again

took 44 minutes. Promised: 3 hours. Written into the stakes.
by hand: 2 things on the list, neither tried today (the mail company, the name of the site)
```

The last line is as important as the first. A rehearsal never tries everything, and it should say what it left out.

[The same on a small scale, on one stack](enforcement/anything-can-be-rebuilt.rehearsed-on-a-schedule/kubernetes.md), in little more than a minute.

## Small and large rehearsals

- **Small, on every change to the platform**: everything is built inside one machine, in a few minutes, and thrown away. It finds what is not described and what depends on itself. It costs nearly nothing.
- **Large, on a schedule**: on real servers, at the real provider, with the data. It finds what only the real place has: the network, the disks, the limits of the account, and how long it truly takes.

The small one is no replacement for the large one. It makes sure that the large one fails for interesting reasons.

## Red flags

- "It is all in the repository", and nobody has built it from there.
- A server with a name that people know.
- The page about a rebuild lies in the wiki that runs on the platform.
- The number in the stakes is round, and nobody knows where it comes from.
- A rehearsal that is always done by the same person.
- Something was "added afterwards, once it was up".
- The rehearsal has passed every time for a year. Break something on purpose, and see that it can fail.

## How it relates

- [Declared and Reviewed](../declared-and-reviewed/README.md) is what makes this possible, and this is what proves it. What is not described shows itself in a rehearsal.
- [Known Stakes](../known-stakes/README.md) asks how long the system may be down when everything is lost. The rehearsal is where a platform's answer comes from.
- [Any Moment Can Be Restored](../any-moment-can-be-restored/README.md) is the other half: the data.
- [Failures Stay Contained](../failures-stay-contained/README.md): a system that has everything of its own in its own space can be built again alone.

## What this lens does not decide

- Whether there are spare servers that take over at once. That keeps a system running when one server dies, and does not help when everything is gone.
- How long a rebuild may take. The stakes say so.
- Whether to go back to the old place afterwards.
