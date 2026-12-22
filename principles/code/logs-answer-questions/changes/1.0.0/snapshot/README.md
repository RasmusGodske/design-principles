---
type: concept-explainer
title: Logs Answer Questions
description: What to log, when, and at which level, so that a log line answers a question somebody asks later - decisions and outcomes, one trace id across all the work one thing started, levels with one meaning, each problem logged once, no secrets or personal details, named log events declared per module, one line for work over many items, and who acted and what started the work on every line. Open when adding, changing or reviewing a log line, when setting up logging, or when a log is full and still does not say what happened.
---

# Logs Answer Questions

> **Log what was decided and what came of it, not that the code ran. Before a line is added, it's clear which question it will answer later, and who will ask it.**

Start with a story. A member of a library asks why she was charged an overdue fee for a book she returned. The log of that night has forty thousand lines. "Calculating fees." "Done." "Processing member." "Processing member." Not one says which member, which book, or why a fee was charged. Every line was true when it was written, and none of them answers anybody.

One line would have: the fee for this loan was charged, because the return was registered two days after the due date. It names a decision, its reason and what it was about. Somebody knew, when writing it, that a member would ask.

## The rules

### A line is worth writing

1. **Log what was decided and what came of it, not that the code ran. Before a line is added, it's clear which question it will answer later, and who will ask it.**
2. **Each level has one meaning. Error: someone has to act. Warning: something unusual happened, and it was handled. Info: a decision and its outcome. Debug: for development only, off in production.**
3. **A problem is logged once, by whoever handles it. Code that can't handle it passes it on without logging. If nothing handles it, the outermost layer logs it once, as an error.**
4. **Work over many items writes one line when it's done: how many were handled, how many were skipped and why, and how long it took. Only an unusual item gets a line of its own.** An item is unusual when someone may ask about it later: it failed, was skipped for an unexpected reason, or was handled differently from the rest. For example, a library charges 2,000 overdue fees: one line at the end, plus a line for the one member whose fee couldn't be charged.

### A line can be found

5. **Every kind of log line has a stable name, a log event, with its details as separate fields. Each module declares its log events in code, and a line can only use a declared one. The list of all log events is generated from the code, never written by hand.**
6. **Every log line carries the id of the trace it belongs to. Work started by other work, like a job queued by a request, keeps the same trace id.**

### A line says where it came from

7. **Shared details, like the trace id, who is acting and which account the work belongs to, are set once where the work starts, and added to every line automatically. They are only used for logging. Code never reads them to decide anything; who may do what is still passed on explicitly.**
8. **Where a person acts, the actor in the log is the one the code checked, including on whose behalf. Where no person acts, the log says it was the system, and what started it. A line always says which of the two it is.**
9. **Every line says how the work arrived, its trigger: a web request, a queued job, a scheduled task, a command, an incoming webhook or a tool call, like an MCP call. And which exact piece of code took it in, its entry point.**

### What a line may hold, and where it goes

10. **Passwords, tokens and keys never go into a log. People are referred to by their id, never by name, email or other personal details.**
11. **Errors that need someone go where they alert someone. Everything else goes to the technical log. A log line is never shown to the people using the app.**

## An example

```
# ❌ says that the code ran; the details are glued into the sentence
log.info("Processing fee for loan " + loan.id)

# ✅ a declared log event: what was decided, why, and about what
log.info(FeeEvents.FeeCharged, loan: loan.id, reason: "returned-after-due-date", daysLate: 2)
```

The second line reads like this in the log. The code wrote the first three fields; the rest was added by itself:

```
fee-charged   loan=812  reason=returned-after-due-date  daysLate=2
              trace=7f3a  actor=system  startedBy=nightly-fees
              trigger=scheduled-task  entryPoint=ChargeOverdueFees
```

[A whole night of the library's log](examples/neutral/README.md) shows the rules together: open it when you set up logging or are unsure what a line should look like.

## Red flags

- A line that says something started, ran or finished, and nothing else.
- A value glued into the sentence, so that two lines of the same kind cannot be found together.
- One problem that shows up three times, once for every layer it passed.
- A warning somebody has to act on, or an error nobody does.
- A line for every row.
- A queued job whose lines cannot be tied to the request that queued it.
- A permission check that reads the actor from what was set for the log.
- A name or an email address in a line.

## How it relates

- [Nothing Fails Silently](../../shared/nothing-fails-silently/README.md) decides which failures must reach a person on their own, and what an error report carries. This principle is about the lines a person goes looking for afterwards.
- [Self-Describing Secrets](../../shared/self-describing-secrets/README.md) keeps secret values out of logs, with a scanner; the first half of rule 10 is checked there.
- [Data Minimization](../data-minimization/README.md) decides what may be logged of another system's answer.
- [Acting on Behalf](../acting-on-behalf/README.md) resolves the actor and passes it on; the log takes its actor from there. A line that says "system" is a label in a log, not an actor: it can do nothing.

## What this lens does not decide

- How long logs are kept. That is set where they are stored, not in the code.
- Which logging tool or store to use.
- How work is measured and followed across several systems. A trace id on every line is enough here.
