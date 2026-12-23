---
type: concept-explainer
title: Safe Maintenance Mode
description: One switch that stops everything in an application that can write - requests that change data, background jobs and scheduled tasks - without a restart, by draining or at once, with outside messages told to try again later, a check that says when it is quiet, and the database as the lock. Open when building or using a maintenance mode, when adding a new way for the application to write, or when preparing a restore or a move to another host.
---

# Safe Maintenance Mode

> **The app has one switch that stops everything that can write: requests that change data, background jobs and scheduled tasks.**

Start with a story. A mistake wipes half the loans of a library, and they are being restored to how they were at noon. The website is closed, and everybody sees "back soon". But nobody told the nightly program that charges overdue fees. It runs in the middle of the restore, against loans that are half there, and writes two hundred wrong fees into them. The page was closed. The application was not.

An application writes in more ways than people click. Before its data can be restored, moved or repaired, all of those ways have to stand still, and somebody has to be able to see that they do.

## The rules

1. **The app has one switch that stops everything that can write: requests that change data, background jobs and scheduled tasks.**
2. **The switch takes effect without restarting anything.** A restart is what cuts running work in half, and it takes longest when there is least time.
3. **There are two ways to turn it on. Drain waits for running work to finish. Stop now ends it at once.** Drain is for planned work, such as a move to another host: nothing is left half done. Stop now is for damage that must not grow.
4. **While it's on, anything coming in from outside is told to try again later, so nothing sent to the app is lost.**
5. **A check says when everything is truly quiet, or names what's still busy.**
6. **The database then stops accepting writes from the app: after the work is done when draining, or straight away when stopping now. Anything still trying shows up as an error.** Stopping each part is the polite way in; the database is the lock. It also holds for the part nobody thought of, and the error says which one that was.

## An example

```
> maintenance on --drain
  pages answer "back soon", no new job or scheduled task starts

> maintenance check
  busy: charge-overdue-fees, running since 20:01

> maintenance check
  quiet: nothing is running, and the database refuses writes from the app

> maintenance off
```

[In Laravel](examples/laravel/README.md): what the framework already does, and what is left to build.

## Red flags

- A "back soon" page, while jobs and scheduled tasks go on behind it.
- A switch that only the machine it was turned on at can see.
- A task that runs in spite of the switch, with no reason written beside it.
- A way past the closed page for the team, through which the team can write.
- "It looks quiet", when nothing was asked.
- A message from outside that is answered with "received" and then dropped.

## How it relates

- [Retire, Don't Erase](../retire-dont-erase/README.md) keeps a way back inside a migration, so most mistakes need neither this switch nor a restore. The switch is for when that was not enough.
- [Nothing Fails Silently](../../shared/nothing-fails-silently/README.md): a write the lock refuses is a failure somebody must see, because it names a part that did not listen to the switch.
- [Single Chokepoint per Fact](../single-chokepoint-per-fact/README.md) makes the list of ways to write a short one.

## What this lens does not decide

- When to use the switch, and how data is restored or moved while it is on. That belongs to running the application.
- What the closed page looks like.
- Work that was already sent to another system before the switch, such as a payment: stopping cannot call it back.
