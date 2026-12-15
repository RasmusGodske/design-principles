---
description: A new principle: what is only compared is hashed, what must be read back is encrypted, every column records the decision, and the key is rotatable, kept away from the data, recoverable and never leaks into logs.
---

## What changed

A new principle, Protected Sensitive Data, with fifteen rules. A value that is only compared (passwords, session tokens, one-time codes, sign-in links) is hashed; a token people create is shown once and only its hash kept; a value the app must use again, or a sensitive value only shown back to people, is encrypted. Every column is marked sensitive or not, and a sensitive column says hashed, encrypted, or why neither, through the same column test as the personal data principle. The key can always be rotated: the new key is added, the old one kept for reading, values re-encrypted by a resumable background job, the old key retired only when a check shows nothing uses it, and kept until the last backup made with it expires. The key is never kept in the database, its backups or the image; the app reads it at start; its home has a second way in; and decrypted values never reach logs, error reports or caches. A guide covers the litmus test for a new column, the costs of encryption, rotation and where the key lives.

## Why

Disk encryption covers a stolen drive; protecting the value itself also covers a leaked dump or backup and anyone reading the database directly. It has costs, so it is decided column by column, and a key that cannot be rotated or recovered turns the protection into a risk.

## How to migrate

1. Add a coverage file for each of the fifteen rules (`design-principles coverage init`).
2. Add the second answer (sensitive or not) to the column test and fill it in, writing the existing failures into a baseline.
3. Hash what is only compared and encrypt what must be read back, starting with passwords, tokens, and keys for outside services; encrypt existing clear columns in place with a resumable job.
4. Put the key outside the database, its backups and the image; give its home a second way in; add its entry to the list of secrets.
5. Practise a rotation in a test, and test that a decrypted value does not reach the logs.

## How to enforce

Ten rules can be checked mechanically (the column test, the protection tests, the rotation test, the key's location, the start check, the logs test); five need review. The enforcement pages give the idea, none built yet.
