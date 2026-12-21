---
type: concept-explainer
title: Errors guide
description: How to meet the rules of the nothing-fails-silently principle - grouping and announcing new errors, deciding what is not an error, exceptions with an end date, the errors page, scrubbing, an outside check, and check-ins for scheduled jobs.
---

# Errors guide

How to meet the [rules](README.md). The rules fix what must be true; the tracker, the grouping and the way of alerting are choices.

## Reach the tracker with context

Install the tracker's client at the entry points (web requests, queue workers, command-line tasks, scheduled jobs), not around each call. Add context once, where the work starts: the version of the build, the id of the acting user, the name of the job or route. An error that arrives with those three can usually be understood without asking anyone.

## Announce new kinds, once

A tracker groups errors by their trace. Alert on a *new group* (and on one that comes back after being resolved), not on each occurrence. A group that is firing thousands of times is one alert and one problem. If a flood of one group hides the next new one, the grouping is too coarse or the rule is silenced too widely.

Alert where a person will see it, and name who: a team channel read during the day, a pager for what cannot wait. The rule asks for a person who acts; where that is decided is recorded on the errors page.

## What is not an error

Ask of each thing that raises: *would a person need to look at this?* If not, it is an outcome.

- A user follows an expired link: show the expired page.
- A search finds nothing: return an empty result.
- A login fails on a wrong password: reply, and count it if abuse matters.
- A request is rejected because its input is invalid: reply with the reason.

These are the system working. Handle them with a normal return, not an exception that the tracker will collect.

## Known errors

Some errors cannot be fixed this week: the cause is in somebody else's system, or the fix is scheduled. Do not mute; mark. Each carries:

- **why** it is left (what is known, what is waiting for what);
- **who** is expected to act;
- **until** a date, after which the error alerts again.

The date forces the question back to a person. A known error list is short, and each entry is a promise. The same shape is used for exceptions in a vulnerability scan: a reason and an end date, and the end date fails the check.

## The errors page

The repository holds either one page, or a reference to where the environment's documentation lives (an operations repository, a knowledge base). Either sits where an agent looks first: the project's documentation index, or next to the setup notes. A reference is enough when several repositories share one environment; then the page it points to says:

- the tracker and the project in it;
- how to get access (for an agent, how to connect its tool to the tracker);
- where the outside check lives and what it asks;
- who gets the alerts and where;
- which scheduled jobs are watched, and which are marked not worth it, with the reasons.

The keys and ids it mentions (the tracker's client key, the project id) are setup values and go on the secrets list too.

## Scrubbing

Trackers collect much by default: request bodies, headers, cookies, query strings, the current user's details. Turn off what you do not need and strip the rest before sending: passwords, tokens, names, addresses, free text that users type. Keep the user's id, not their email. Test it once by raising an error with fake personal data and reading what arrived.

## The outside check

An app that is down cannot report. Something outside it, on another network and by another provider than the app's own, asks it every minute or so and alerts after a few failures in a row. The check should ask for something that needs the app to be well (a status address that touches the database), not only that a server answers.

## Scheduled jobs

A job that never runs raises no error. Two honest answers:

- **Watched**: at the end of each run the job checks in with a monitor, which alerts when a check-in does not arrive in the expected window (a little longer than the job's period). Ask for a check-in at the start as well, if a job that hangs matters.
- **Not worth watching**: write down why ("regenerates a cache that rebuilds itself on use"). Re-read the reason when the job changes.
