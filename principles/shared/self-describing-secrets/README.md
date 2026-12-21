---
type: concept-explainer
title: Self-Describing Secrets
description: Why a secret and the setup values that belong with it must explain themselves - one home chosen by the cost of losing it, a name that says what it is, notes on origin, use and rotation, a list in the repository without values, and a scanner that keeps secrets out of code and logs. Open when adding a secret or a setup value, choosing where to keep one, naming one, or finding one nobody can explain.
---

# Self-Describing Secrets

> **Anyone who finds a secret can understand it, find where it is used and replace it, without asking anybody.**

Start with a story. A deployment fails on a Friday: a key has expired. It is called `KEY_2`. Nobody knows what it signs, who made it, whether a copy exists elsewhere, or how to make a new one. The person who created it left a year ago. The team spends the afternoon reading code to find what uses it, and guesses at the rest.

A secret is written once and needed rarely, which is exactly why nobody remembers it. The remedy is to write the memory down next to the secret, so that finding it, understanding it and replacing it need no one.

## Scope

The rules cover **secrets** (passwords, tokens, signing keys) **and the setup values that belong with them**: client ids, application ids, tenant names. A setup value is not secret, but it is just as hard to hunt down when it is needed. It gets the same home, naming, notes and list entry, and is marked *not secret*.

## The rules

### Where a secret lives

1. **A secret that is costly to lose has one home.** Costly means it took special setup or special permissions to make, a signing key for example. Its value and its notes live in one place. Every other place that holds it (a pipeline's settings, a server's environment) is a copy that can be rebuilt from the home.
2. **A secret that is cheap to recreate may live only where it is used**, when how to make a new one is written next to that place. Cheap means minutes of work and no special permissions, a setup token for a tool, say.

The principle never says *where* a home is. A vault, a password manager, an encrypted file: the choice is the project's.

### What it is called

3. **The name alone says what the secret is**, including its environment, from the first day.
4. **Each project writes down one naming order and every name follows it**, so related secrets sort together.

### What is written about it

5. **The notes say where the value came from and how it was created, where it is used, and how to rotate it.** Someone reading only the notes can replace the secret.
6. **A list in the repository names every secret and setup value the project needs**, with no values: one keyed entry each.
7. **Each entry says what the secret is for, where it lives, what uses it, whether it is secret, and how to create or rotate it** (or points to the notes that say so).
8. **Every secret the pipelines or the application's configuration ask for is on the list.**
9. **Nothing on the list is unused.** A secret no longer asked for is removed from the list, and from where it lives.

### Keeping them out of the wrong places

10. **A scanner runs on every change and fails on anything that looks like a secret.**
11. **No secret value appears in the logs.**

The details (how to choose a naming order, what a list looks like, what to do when one leaks) are in [the secrets guide](secrets-guide.md).

## Red flags

- A secret called `TOKEN`, `KEY_2` or `PASSWORD`.
- A secret that exists only in one person's notes, or in a pipeline's settings with no other copy, though no one could recreate it quickly.
- Someone asking "what uses this?" and nobody able to answer without searching the code.
- A list of secrets that has not changed in a year, while the code asks for new ones.
- A value pasted into a chat or a ticket "just this once".

**Don't overdo it:**

- **No list entry holds a value.** The list is documentation; the home holds values.
- **A cheap secret needs no vault.** Rule 2 lets it live where it is used, so long as a stranger can make a new one.
- **Not every string is a secret.** A public address is no secret; a client id is a setup value, marked *not secret*, kept so that it can be found.

## What this lens does not decide

- Where the home is, or what stores it.
- How a secret is created, or how often it is rotated.
- Who may read a secret. That is access control, covered by the store's own rules.
