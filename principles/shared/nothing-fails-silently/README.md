---
type: concept-explainer
title: Nothing Fails Silently
description: Why a failure in production must reach you before a user tells you, with enough context to find the cause, and why every alert must be worth acting on - errors reaching a tracker, new ones announced once, normal outcomes not raised as errors, known errors with a reason and an end date, a page saying where errors go, version and actor on every error without personal data, an outside check for the whole app, every scheduled job watched or marked not worth it, and an outcome reported as it was, unknown included. Open when setting up error tracking, adding alerts, adding a scheduled job, calling another system whose answer may not come, or when alerts have started to be ignored.
---

# Nothing Fails Silently

> **When something breaks in production you find out before a user tells you, with enough context to find the cause. And every alert is worth acting on, so none of them become noise.**

Start with a story. A customer writes in: the export has not worked for a week. Nobody on the team knew. The error had been raised a few hundred times and went to a log nobody reads. When they finally look, it is a one-line fix, but there is no version on the error, no sign of who was affected, and a week of exports to redo by hand.

Next door, the opposite: a channel that gets forty alerts a day. Thirty-nine are a harmless condition that happens on every expired link. People mute the channel. The fortieth is a payment failing, and nobody sees it.

Both are the same failure: the alert does not reach a person who will act on it. The remedy has two halves, and they need each other: *tell me about every real problem*, and *tell me about nothing else*.

## The rules

### You find out first

1. **Every real error reaches an error tracker with enough context to understand it.** A stack trace alone is not enough: what was being done, in which version, for whom.
2. **A new error is announced once, before a user notices.** Errors are grouped, so a new kind of error alerts the people who maintain the app a single time, not once per occurrence.

### Every alert is worth acting on

3. **Something that is not a problem is not an error.** An expired link, a failed password attempt, a lookup that found nothing: the code handles it as a normal outcome and does not raise it. An error is for what a person should look at.
4. **A known error that cannot be fixed yet carries a reason and an end date.** The reason says why it is left, and who is expected to act.
5. **Past its end date, a known error alerts again.** Nothing is left to ring forever, and nothing is silenced forever.

Alerts people learn to ignore hide the real one. A recurring alert about something that affects no customer is the worst kind: nobody is motivated to fix it, so everybody learns to skip it, including the day it means something else.

### You can find where to look

6. **An agent looking at the repository can find where its errors go and how to look into them**: which tracker and project, how to get access, where the outside check lives, and who gets the alerts. The repository need not hold these details itself: it either writes them down, on a page found without being told, or points to where the environment's documentation lives (an operations repository, a knowledge base). Either way, an agent reading the code can always learn about the environment it runs in.
7. **The tracker's keys and ids are on the project's list of secrets and setup values.** (This is the list of [the principle on self-describing secrets](../self-describing-secrets/README.md).)
   Applies when: the project keeps such a list.

### What an error carries

8. **Every error carries the version that raised it**, so it leads to the exact code (see [the principle on versions](../../code/versions-say-what-they-promise/README.md)).
9. **Every error carries who was acting**, as an id, never a name or address.
10. **No error carries personal or sensitive data.** Trackers collect a lot by default (request bodies, headers, user details); it is scrubbed before it leaves.

### When there is nobody to report

11. **A check outside the app alerts when the whole app is down.** A dead app cannot report its own errors, so something that is not the app asks it, on a schedule, and alerts when it does not answer.
12. **Every scheduled job is either watched or marked as not worth watching, with the reason.** Some jobs do not matter, and that is a fine answer; "nobody decided" is not.
13. **A watched job checks in on every run.**
14. **A missing check-in alerts**, within a window a little longer than the job's period. A job that never starts raises no error; only the absence of its check-in shows it.

### What is reported is true

15. **Something that failed, was refused or was only partly done is never reported as done. Something that was done is never reported as failed. If we can't know which it was, we say that, and we only try again if doing it twice does no harm.** It holds whoever gets the answer: a person at a screen, another program or an agent.

There are three answers, not two: it was done, it was not done, and nobody knows. The third is the one that gets lost. A shop asks a bank to pay a supplier, and the connection drops before the bank answers. The payment may have gone through. Recorded as "failed", it is sent again by the next run, and the supplier is paid twice. Recorded as "unknown", it waits until somebody has looked. Fetching a list of orders a second time harms nobody, so that is simply tried again.

The details (what to group, how to scrub, who to alert, how to keep the outside check outside) are in [the errors guide](errors-guide.md).

## Out of scope, on purpose

What to log in general. Logging is how a person reconstructs what happened; this principle is about the failures that must reach a person on their own. What is worth a log line is decided by [Logs Answer Questions](../../code/logs-answer-questions/README.md); open it when adding one.

## Red flags

- A user is the first to report something broken.
- A screen that says "saved" when the save was refused, or "failed" when only the step after it did.
- A timeout recorded as "not done", and tried again by the next run.
- An error that is caught and swallowed, or written to a log nobody reads.
- An alert channel that has been muted.
- An error "known" for months, with no reason and no date.
- An error with no version, so it cannot be tied to a build.
- A tracker holding customers' names, emails or request bodies.
- A scheduled job nobody would notice stopping.
- Nothing in the repository that says where its errors go or where to read about the environment.

**Don't overdo it:**

- **Not every job needs a watch.** Rule 12 accepts a reasoned "no".
- **Not every failure is an alert.** A failed login or an expired link is the system working; rule 3 keeps it out of the tracker.
- **A pointer is enough.** Rule 6 does not ask for a handbook in every repository; a stranger following the page or the pointer should be able to find the answers in five minutes.

## What this lens does not decide

- Which tracker or monitor to use.
- What to log in general; see [Logs Answer Questions](../../code/logs-answer-questions/README.md).
- How an alert is delivered (chat, mail, a pager) beyond reaching a person who acts.
- How an incident is handled once found.
