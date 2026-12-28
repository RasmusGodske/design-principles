---
type: concept-explainer
title: Known Stakes
description: Every system says in writing how long it may be down and how much recent data it may lose, a shared platform says what it can deliver, and a check holds the two against each other. Open before choosing servers, copies or backups, when putting a system on a shared platform, or when nobody can say how bad it is that something is down.
---

# Known Stakes

> **Every system says in writing how long it may be down and how much recent data it may lose.**

Start with a story. A small firm runs two things on the same server: the booking system its front desk lives on, and a list where people sign up for lunch. On a Friday afternoon the server dies. The lunch list is back within a minute, because the person who built it liked the idea of three copies. The booking system is back on Monday. Nobody had chosen that. Nobody had been asked.

How much care a system gets is always decided. When it is not decided in writing, it is decided by whoever built it, that day, from what they happened to find interesting.

## The two questions

1. **How long may it be down?**
2. **How much recent data may it lose?**

They are answered in plain words and with a number: an hour, a day, a week; nothing, the last minute, everything.

**Any answer is allowed, as long as it is written down.** "It may lose everything, it only holds sign-ins, so everybody signs in again" means no backups at all, and that is a decision, not a gap. A spare-time project and a system people's wages depend on answer the same two questions.

The answers count for whatever goes wrong, also losing everything at once. That is rare, and takes far longer to come back from than one dead server. So a system may give a second, longer time for that case alone: "an hour, or a day if everything is lost". A system that says nothing about it means its one answer for both.

## The rules

1. **Every system has a stakes file with both answers.** It is kept in the repository that says how the system is run, since the same application can matter a lot to one owner and little to another.
2. **A platform that carries several systems has a stakes file of its own.** It says what the platform delivers: how long it takes to come back when one server dies and when everything is lost, and how often it is backed up. The numbers come from having tried it.
3. **No system asks for more than the platform under it delivers.** A small system can stand on a strong platform, never the other way round. When the two do not fit, the system moves, the platform is made stronger first, or the system's answers are honestly lowered.
4. **A check compares the two, and it runs when either file changes.** Taking away a server can break a system whose own file nobody touched.
5. **A system promises no more than the outside services it cannot work without.**
6. **A person owns the answers, and only that person changes them.** So a builder, or an agent, never lowers the stakes to make a check pass.
7. **The file names the day it is looked at again.** More people come to rely on a thing than anybody planned.

## What else is in the file

The two answers are what the check reads. Below them, in plain words, stands what somebody needs who has to decide something about the system:

- **Why** the answers are what they are.
- **Who relies on it, and when**: "the front desk, all day", "only me, in the evening". Maintenance is planned around it.
- **What it depends on.** What the platform runs for it is only named, since the platform's file covers it. An outside service is listed with what that service promises.
- **How far its code is trusted**: reviewed and our own, built quickly, or somebody else's. That decides how strongly it is kept apart from the rest.
- **Who is told** when it is down.

Personal data is not listed again here. It has a register of its own.

## An example

```
booking                              the shared platform
  may be down      4 hours             back after a dead server     2 minutes
  may lose         5 minutes           back after losing it all     3 hours, tried in March
  relied on by     the front desk      backed up                    every minute
  owner            Ida                 owner                        Jonas

lunch-list
  may be down      a week
  may lose         everything
```

Both fit. If the platform goes down to one server and takes a day to rebuild, the check fails on that change and names both sides: "booking may be down 4 hours, the platform takes 24 hours". The lunch list still fits.

[These files written out, with a third system, and what the check says](examples/several-systems-one-platform.md).

## What follows from the answers

The other principles for running a system take their size from here:

| Answer | What it decides |
|---|---|
| It may be down for minutes | More than one server, and a copy that takes over |
| It may be down for a day | One server, and a way to build it again that has been tried |
| It may lose minutes | Every change is shipped off-site as it happens |
| It may lose a day | One backup a night |
| It may lose everything | No backup |

So the stakes are the reason to give when a rule about backups or copies does not apply, and the reason to give when it does.

## Red flags

- "It has to be up all the time", with no number.
- Three copies of something nobody would miss before Monday.
- One backup a night, and nobody has said that a day may be lost.
- A platform that promises an hour and has never been rebuilt.
- The numbers were changed in the same pull request as the thing that did not meet them.
- Nobody knows whom to ask.

## How it relates

- [Any Moment Can Be Restored](../any-moment-can-be-restored/README.md) is how "it may lose minutes" is kept. Whether it applies, and how far back it reaches, is read from the stakes.
- [Operators Can Look](../operators-can-look/README.md) says that those who run a system can see how it is doing. How much is built for that follows the stakes.
- [Personal Data Has a Purpose](../../code/personal-data-has-a-purpose/README.md) keeps the register of personal data, and bounds how long a backup may be kept.
- [Working Agreements](../../shared/working-agreements/README.md) are where a repository says what an agent may not change alone. The answers in this file belong there.

## What this lens does not decide

- What the numbers should be. A person decides that, and "a week" is as good an answer as "a minute".
- How they are met. Servers, copies and backups are chosen afterwards.
- What it costs to be down. It may be the reason for a number, but it need not be worked out to give one.
