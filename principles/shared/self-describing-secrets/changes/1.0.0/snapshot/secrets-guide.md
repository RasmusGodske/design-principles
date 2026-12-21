---
type: concept-explainer
title: Secrets guide
description: How to meet the rules of the self-describing-secrets principle - choosing a home by the cost of losing a secret, a naming order and its trade-off, what notes and a list contain, what to do when a secret leaks, and the limits of a scanner.
---

# Secrets guide

How to meet the [rules](README.md). The rules fix what must be true; the order of a name, the shape of the list and the scanner are choices.

## Homes, by the cost of losing it

Ask of each secret: *if it vanished today, how long to get a working one?*

- **Costly** (a signing key, a certificate that took an approval, a key the other side must register): one home, with the value and the notes. Everything else is a copy; if a copy is lost, rebuild it from the home. Never the other way round.
- **Cheap** (a token minted in a few minutes in a tool's own settings): it may live only where it is used. Then write beside it how to mint a new one, in the same place a stranger would look: the setting's description, or the line above it in the configuration.

Where the home is does not matter to the principle. It matters that there is one, that it is found by looking where people look, and that it is not one person's laptop.

## A naming order

Pick one order and write it in the list's header. Two common ones:

- **Broad to narrow, environment last**: `product-service-what-environment`. Related secrets sort together (everything of one service is side by side), and a missing environment stands out at the end of the name.
- **Environment first**: `environment-product-service-what`. All of one environment is together, which helps when an environment is created or deleted as a whole, but the secrets of one service are scattered.

Either works; mixing them does not. The name says what, not who: a person's name in a secret's name is out of date when they leave.

## Notes

Three things, short, in the home next to the value:

- **Origin**: where the value came from, how it was created, what permissions its creator needed.
- **Use**: where it is used (which pipeline, which service), so that the replacement reaches every copy.
- **Rotation**: the steps to replace it, in order, and who or what to tell.

## The list

One keyed entry per secret or setup value, in a file in the repository. A sketch:

```
database-password-production:
  what for: the application's connection to its database
  where it lives: the vault, entry "database production"
  used by: the application's production configuration; the nightly backup job
  secret: yes
  rotate: see the vault entry's notes

identity-client-id-production:
  what for: the sign-in provider's client id
  where it lives: the provider's admin page, application "main"
  used by: the production configuration
  secret: no
  rotate: not rotated; create a new application and replace here
```

Two checks keep it honest. One reads the pipelines' definitions and the application's configuration for every name they ask for, and fails on a name that is not listed. The other fails on a listed name that nothing asks for. A list that only grows decays; a list checked both ways does not.

## When a secret leaks

A secret that landed in code, a log, a ticket or a chat is **rotated**, not only deleted. Deleting it from the latest version leaves it in history, in copies and in caches. Replace the value at its home, update the copies, then remove the old one from where it was exposed.

## What a scanner can and cannot do

A scanner finds what has a shape: a key with a known prefix, a private key block, a long random string next to a word like "secret". It does not find a plain password with no shape. It is a safety net, not a guarantee, which is why the rules also ask for logs and code that never receive a value in the first place.
