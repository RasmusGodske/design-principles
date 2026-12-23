---
type: concept-explainer
title: Operators Can Look
description: The people and agents who run a system can see its state, logs and metrics without asking for anything, each with their own access, which cannot change anything and never shows secret values or personal data, and which is tested by breaking something on purpose. Open when deciding what a developer or an agent may see of a running system, when setting up a cluster, a dashboard or a tool for reading one, or when somebody had to ask for a key to find out what was wrong.
---

# Operators Can Look

> **Anyone who helps run the system, people and agents alike, can see its state, logs and metrics without asking for anything.**

Start with a story. A library's system answers slowly one morning. The agent that is asked to find out why has no access to it, so it asks the one developer who does. She is on a train. When she gets to a computer she has two choices: look herself, or hand over her own key, which can also delete everything. She hands over the key, because it is quicker. The cause was a full disk, and seeing it would have taken a minute.

The usual setup has one kind of access, the kind that can do everything. So it is either kept from the ones who need to look, or given to ones who only needed to look.

## Who the operators are

**An operator is a person or an agent who helps run the system.** It is a short list, written down, and not everybody in the company, let alone everybody. Being on the list is the asking: after that, nobody asks again to look.

## The rules

1. **Anyone who helps run the system, people and agents alike, can see its state, logs and metrics without asking for anything.** What is running and in which version, what it has said, and how it is doing.
2. **That access can't change anything. A test tries to change something with it, and it must be refused.** This is what makes it safe to give, also to an agent.
3. **Reading never shows secret values or personal data. You can see that a secret exists, but not what it is, and logs follow the same rule.**
4. **Each operator has their own access, never a shared one, so you can always tell who looked.** One operator's access can also be taken away without touching the others'.
5. **It shows enough to find out why something broke. That's tested: break something on purpose, and someone with only read access has to find the cause.** Now and then, not in every build.

## Ways in

The rules say what must be true, not how it is built. Three ways, from small to large; how far to go follows the system's stakes.

- **A key of their own that can only read**, one per operator, used with the ordinary command-line tools. Nothing has to be built.
- **Tools or pages on top of it.** For a person, a dashboard behind the sign-in they already use. For an agent, a small set of tools that can only ask questions.
- **One place in front of everything**, which knows who is asking and holds the keys itself, so that no operator holds one.

An agent can use each of them, and that is much of the point: it can find the cause of a fault by itself, at any hour, and hand over an answer instead of a question.

## An example

```
who          way in                      sees                                 may change
developer    dashboard, own sign-in      state, logs, metrics                 nothing
agent        read tools, own identity    state, logs, metrics                 nothing

agent: change the number of copies       → refused
agent: read the secret "mail-key"        → its name and age, not its value
agent: why was the site slow at 9:10?    → the disk of the search index was full from 9:04
```

[A worked example on one stack](examples/kubernetes/README.md): the role that can only read, and what was learned when agents used it.

## Red flags

- "Ask somebody who has access."
- One admin key that everybody uses, because it was easier.
- An agent working under a person's own account.
- Read access that can open a shell, or send a request to any part of the system. Both can change things.
- A setting that is not marked as secret and holds a password.
- The first time somebody tried to find a fault with the read access was during a fault.

## How it relates

- [Logs Answer Questions](../../code/logs-answer-questions/README.md) decides whether what is seen is worth seeing, and keeps secrets and personal details out of the lines.
- [Protected Sensitive Data](../../code/protected-sensitive-data/README.md) is about the values in the database, which this access does not reach.
- [Self-Describing Secrets](../../shared/self-describing-secrets/README.md) gives a secret a name that says what it is, so seeing the name is enough.
- [Nothing Fails Silently](../../shared/nothing-fails-silently/README.md) tells somebody that something is wrong. This principle lets them find out what.

## What this lens does not decide

- How an operator gets to change something when it is broken. That is another kind of access, given by a person and for a short time.
- What the application's own users may see.
- Reading the database itself. Its rows are personal data, so that is a decision of its own.
