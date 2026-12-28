---
type: concept-explainer
title: There Is Always a Way In
description: Every system has a way in for the worst day that is written down, does not need the thing it repairs, is prepared on a calm day, is opened by a person each time, ends by itself and leaves a trace. Open when setting up a system or a platform, when deciding who holds its highest keys and how exposed its door is, or when something is down and the ordinary access no longer works.
---

# There Is Always a Way In

> **On the worst day, somebody can get in and repair it. How is decided on a calm day, and written down.**

Start with a story. A library's systems go down on a Sunday. Everybody signs in to them through one page, and that page runs on what is down. The keys that go round it are in a safe place, and Jonas knows where. Jonas is on a ferry. When he comes ashore he finds the keys, and learns that they work only from the office. It is evening before anybody can look at what is wrong, and then it is mended in ten minutes.

Afterwards Jonas opens it for everybody, so that this never happens again. It stays that way for two years.

Both are the same mistake. Nobody had decided how one gets in when nothing works, so it was first impossible, and then open.

## When it applies

Every system that somebody would want to repair, and always the platform under several systems. How strict it is follows the [stakes](../known-stakes/README.md). For a tool that may be away for a week, five lines may be enough: who, where the keys are, and what to do.

## The rules

### On a calm day

1. **The way in is written down where it is found when everything is down.** Who may open it, where the keys are, and the steps, for somebody who has not done it for a year.
2. **The way in does not need the thing it repairs.** Not its sign-in, not its network, not a tool that runs on it.
3. **Whatever else it needs is on the page, with what happens when that is away too.** A private network or a sign-in that runs elsewhere is fine. It is one more thing that can be down on the same day, so the page names a second way, or says that one then waits.
4. **All of it is made beforehand, except the one thing that opens it.** On the day there is one thing to make and one thing to do.
5. **The owner answers the questions below, and never whoever sets it up.** Each answer is a choice between being locked out and being open.

### On the day

6. **A person decides each time that somebody gets in.** It may be an agent that goes in and does the repair, and often that is quicker. That it may, today, for this, is a person's decision.
7. **What is handed out ends by itself.** Nobody remembers to take it back on the evening everything works again. The keys that do not end are never handed out.
8. **The lowest level that can repair it comes first.** Most faults are mended without the key that can erase a server.

### The rest of the year

9. **The way in is shut when nobody uses it.** It is shut again by itself, and not by somebody's memory.
10. **Every use leaves a trace outside the system.** Who, when, what for, and what was done. A trace inside is gone with the system, or with whoever wants it gone.
11. **It is tried on a schedule.** By somebody else than the one who made it, from the page alone.

## What a person must decide

This principle does not say how. Whoever sets a system up, an agent too, **asks the owner these questions, and does not answer them alone**. The answers go on the page.

| Question | Some answers, from open to strict |
|---|---|
| How exposed is the door? | reachable by anybody and locked by keys · shut, and opened for one address on the day · only through a private network · only from one room |
| Who may open it? | one named person, and who when that person is away · two together |
| Who may be let in? | the person who opened it · also a colleague · also an agent |
| How long does it last? | hours. Longer has a reason |
| What shuts it? | a job, some hours later · the key ends and there is nothing to shut |
| What else does it need, and if that is away? | nothing · a store of keys, and otherwise a printed one in a safe |
| How often is it tried? | with the [rebuild](../anything-can-be-rebuilt/README.md) · twice a year |

There is a price on both sides. A strict door keeps others out, and one day it is you who stands outside. An open one is always there, for everybody. The stakes say which is worse.

## An example

A small library chose this, and wrote it down in an afternoon:

```
Exposed     shut. Opened for one address on the day
May open    Jonas; Ida when he is away
Let in      also an agent, with a key that ends after four hours
Shut by     a job after six hours, and the script when it ends
Needs       the store of keys. If it is away: the printed key in the safe
Tried       four times a year, by whoever did not do it last time
```

[How they do it, step by step](examples/kubernetes/README.md): one container with all the tools in it, one short key to make, one script to run, and a page that an agent can read aloud to somebody who has not done it for a year.

## Red flags

- "Ask Jonas."
- The page about it lies on what is down.
- The only way in goes through the sign-in that runs on the platform.
- A key with every right lies on a laptop, "for emergencies", and has no last day.
- It was opened in March, and nobody has shut it.
- An agent holds the highest key every day, because it might need it one day.
- Everybody knows how it works, and nobody has done it.

**Don't overdo it:**

- **One way that is tried beats three that are not.** Each further way is one more thing to keep in order, and one more door.
- **The way in is for repair.** Somebody who uses it every week needs better [access for looking](../operators-can-look/README.md), or a better way to make changes.

## How it relates

- [Known Stakes](../known-stakes/README.md) decides how strict it is, and how quickly one must be in.
- [Declared and Reviewed](../declared-and-reviewed/README.md): what is changed on the day is written back the same day, or it is undone.
- [Every Secret Has Its Place](../every-secret-has-its-place/README.md): the highest keys are of the kind that a person must be able to open.
- [Anything Can Be Rebuilt](../anything-can-be-rebuilt/README.md) is what remains when getting in does not help. Try the two together.
- [Operators Can Look](../operators-can-look/README.md) finds most faults without any of this.

## What this lens does not decide

- The answers to the questions above.
- Who is called at night, and whether anybody is.
- How a fault is repaired once somebody is in.
