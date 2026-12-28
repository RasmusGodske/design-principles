---
type: concept-explainer
title: Declared and Reviewed
description: What runs is what the repository says - one automatic process brings it into place, a change gets in only as a reviewed merge, everybody else can only read, and what differs is found, put back or reported. Open when setting up how a system is deployed or changed, when somebody is about to fix something by hand on a running system, or when nobody can say why it looks the way it does.
---

# Declared and Reviewed

> **What runs is exactly what the repository says, and the only way to change it is to change the repository.**

Start with a story. A library's system was slow one evening, so somebody who knew how gave it more memory, by hand, in a minute. It helped. Four months later the whole thing is moved to new servers, built again from the repository, and it is slow. Nobody remembers that evening. The one place that knew was the old server, and it has just been deleted.

Nothing was done badly. The change was right. It was only made in the one place where nobody could read it.

## Two halves

**Declared** means that the repository describes how the system should be, and not the steps for getting there: "two copies of the site, this version, this much memory". Something automatic compares that with what runs, over and over, and makes it true.

**Reviewed** means that a change to that description is looked at by somebody else before it counts. Since the description becomes the system, whoever can merge can change everything. That is where the care belongs.

## The rules

1. **Everything that runs is described in a repository.** The systems, and also what they stand on: servers, networks, access, the alarms.
2. **Only one automatic process can write to the running system.** It brings what is described into place. Not one process and a few people. When two write, nobody knows which was last.
3. **A change gets in only by being merged, and somebody other than its author has reviewed it.** Who that must be, a person, an agent, two people, follows the stakes.
4. **The review shows what the change does to the running system.** Three changed words in a shared file can touch nine systems, and the words alone do not say so.
5. **People and agents have access that can only read.** Access to change something is given for one emergency and a short time.
6. **A described thing that was changed by hand is put back.**
7. **A thing nobody described is found, by a look on a schedule.** It is not deleted by itself. It may be what keeps the system alive tonight.
8. **Somebody is told of every difference**, of what was put back, of what was found, and above all of what could not be put back.
9. **What was changed by hand in an emergency is written into the repository the same day.** Otherwise rule 6 undoes the repair, or the next rebuild does.

## Two kinds of difference

They look alike and need different answers:

| | A described thing was changed | Something nobody described |
|---|---|---|
| For example | the memory of the site, raised by hand | an access given "just for today" |
| Does the automatic process see it? | yes, it knows how it should be | **no, it only looks after what it made itself** |
| What happens | it is put back, within minutes, or the process says that it cannot | nothing, until something else looks for it |
| What it takes | nothing more than the process itself, and a message | a check of its own, on a schedule |

The second kind is the one that surprises. An automatic process that reports "all is as described" has said nothing about what it never made, and that is where forgotten access lives.

## An example

```
09:10  change   the site: 2 copies → 3
         shows    site: copies 2 → 3. Nothing else changes.
         reviewed by Jonas, merged
09:12  in place

14:31  by hand  the site: memory 1 → 2
14:32  put back. Told: "site was changed by hand at 14:31, put back"

Monday 06:00   the weekly look
         not described: access "quick-fix", full rights, made on Thursday by Ida
```

[The same on one stack](enforcement/declared-and-reviewed.undescribed-things-are-found/kubernetes.md), with what a check for the second kind learned on its first run.

## In an emergency

There is one, sooner or later, and a rule that forbids the repair will be broken. So the way is prepared:

1. Try the ordinary way first. A small change and a quick review often take five minutes.
2. If that is too slow, somebody is given access to change that one system, for a short time, and it is noted who and why.
3. The automatic process is told to leave that system alone while it lasts, or it will undo the repair.
4. The same day, the change goes into the repository, the process is switched on again, and the access is gone.

## Red flags

- "I just changed it quickly in the console."
- A step-by-step guide for setting up a server.
- A rebuild from the repository that nobody has tried, because "there are a few things to add afterwards".
- The automatic process is switched off for one system, and nobody knows since when.
- Everybody on the team can merge without a second pair of eyes, and merging changes what runs.
- A key that can change the running system lies where the builds run. Then a build can change it without a merge.

## How it relates

- [Known Stakes](../known-stakes/README.md) decides how much review a change needs, and how soon a difference must be found.
- [Operators Can Look](../operators-can-look/README.md) is the reading access of rule 5. Without it, people keep the wider access "for looking".
- [Any Moment Can Be Restored](../any-moment-can-be-restored/README.md) brings back the data. This principle is what brings back the rest.
- [Nothing Fails Silently](../../shared/nothing-fails-silently/README.md) says that a message has somebody who receives it.
- [Working Agreements](../../shared/working-agreements/README.md) are where a repository writes down who may review what.

## What this lens does not decide

- How emergency access is given, and by whom. It only says that it is short, noted and written back.
- What data the system holds. Rows in a database are not described in a repository.
- Which tool brings the description into place.
