---
type: concept-explainer
title: Failures Stay Contained
description: Each system runs in a space of its own with walls around it, so one that is broken into, stuck or greedy cannot reach the others or take what they need - and the walls are tried on a schedule. Open when several systems share servers, when putting a new system on a platform, when one system should call another, or when deciding what they share.
---

# Failures Stay Contained

> **Each system runs in a space of its own, and what goes wrong there stays there.**

Start with a story. A library runs three things on the same servers: the loans, the booking of rooms, and a small quiz for the summer holidays. The quiz was made in a week, and nobody has looked at it since. In October somebody finds a hole in it and gets in. From the quiz they can call the loans system directly, since nothing stands between the two. The loans system trusts what comes from inside.

The next year it is not a break-in. The quiz has a fault that eats memory, a little more each hour. On a Tuesday the servers are full, and what falls over is the loans.

Two stories, and the same mistake. The least important system decided how the most important one fared.

## Two ways to hurt a neighbour

| | Reaching it | Starving it |
|---|---|---|
| For example | a broken-into quiz calls the loans, or reads its password | a stuck quiz takes all the memory, or fills the disk |
| Needs somebody with bad intentions? | usually | no, a fault is enough |
| The wall | no way between two systems, unless one is described | a ceiling on what each can take |

A platform with only the first wall feels safe, and falls over on an ordinary Tuesday. Both belong to a space from its first day.

## The rules

### The space

1. **Each system runs in a space of its own**, with everything that is only its own: its programs, its settings, its database and what runs that database. Removing the system removes the space, and nothing is left behind.
2. **What several systems share is written on a list.** Every shared part is a way for one failure to become everybody's. Some are worth it, such as the way in from the internet. Each stands there with its reason.

### The walls

3. **A system cannot reach another system, unless that way is described.** The description says who may call whom, on which door.
4. **The credentials of one system open nothing that belongs to another.**
5. **Each system has a ceiling on the memory, the processor time and the disk it can take.** What hits the ceiling is the system itself, and never its neighbour.
6. **The platform keeps room for itself that no system can take.** The parts that hold the walls up, and those that tell somebody about trouble, must outlive the trouble.

### Keeping them up

7. **Every space is made from one template that brings the walls.** A wall that somebody must remember to build is missing in the space that was made in a hurry.
8. **A system cannot change its own walls.** Whoever breaks into it can do what it can do.
9. **A test on a schedule tries to get through the walls.** From one space it tries to call, read and overfill another, and every attempt must be refused.

## An example

```
tried from "walls-a" against "walls-b", every night

ok   reaches its own service
ok   the other service answers its own
ok   refused: calling the other's service
ok   refused: reading the other's secret
ok   refused: taking down its own wall
ok   refused: raising its own ceiling
ok   refused: taking more memory than its ceiling
```

The first two lines look odd in a test of walls. They are the ones that make the rest worth reading: a call that fails because nobody is home looks exactly like a call that was refused.

[The same on one stack](enforcement/failures-stay-contained.walls-are-tried/kubernetes.md), and [what a space is made of there](enforcement/failures-stay-contained.no-way-unless-described/kubernetes.md).

## When one system does need another

Often it does: the booking of rooms wants to know who is a member. Then the way is described like everything else:

1. It is written where the system that is **called** is described, since that is whose wall is opened: who may come, and to which door.
2. The system that calls writes the other one down among what it cannot work without. Its [stakes](../known-stakes/README.md) are now no better than the other's.
3. It is one door, and not the whole space.

If two systems need more and more doors to each other, they may be one system.

## How strong the walls are

As strong as the stakes ask for. Usually a space with these walls on shared servers is enough. A system can also have servers of its own, or an account of its own at the provider, when a break-in through the servers themselves would be too costly, or when an outside customer must share nothing. The rules are the same, and only the material changes.

## Red flags

- "They are all internal, so they may talk to each other."
- One database server with a database for each system, and one of them is being upgraded tonight.
- One password that several systems use.
- A system without a ceiling, "for now, until we know what it needs".
- The part that sends the alarms has the same place in the queue as the quiz.
- A new space made by copying the last one.
- Nobody has seen a wall refuse anything.

**Don't overdo it:**

- **Parts of one system need no walls between them.** The space is around the system, and not around each program.
- **A ceiling is not a guess for ever.** Set it well above what the system uses, look at it after a month, and raise it by a merge. A ceiling that is hit every week is only a slow fault.

## How it relates

- [Known Stakes](../known-stakes/README.md) decides how strong the walls are. Because of the walls, a system with low stakes can live beside one with high stakes.
- [Declared and Reviewed](../declared-and-reviewed/README.md) is why a wall that was opened by hand is closed again.
- [Self-Describing Secrets](../../shared/self-describing-secrets/README.md) covers what a system's credentials are called and where they live.
- [Nothing Fails Silently](../../shared/nothing-fails-silently/README.md): a system that keeps hitting its ceiling is contained, and still broken. Somebody must hear of it.

## What this lens does not decide

- How many servers there are, and when more are added.
- Who the people are that may enter a space.
- What a system does when a system it calls is away. That is its own code.
