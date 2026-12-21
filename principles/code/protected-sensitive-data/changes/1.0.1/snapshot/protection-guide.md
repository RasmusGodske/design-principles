---
type: concept-explainer
title: Protection guide
description: How to meet the rules of the protected-sensitive-data principle - the litmus test for a new column, hash or encrypt, what encryption costs, how to rotate a key without downtime, where the key lives and how to survive losing it, and keeping decrypted values out of logs.
---

# Protection guide

How to meet the [rules](README.md). The rules fix what must be true; the choice of tools is the stack's.

## The litmus test, asked when a column is added

1. **Would it hurt someone if this leaked in a database dump?** Health details, notes about a person, private messages: yes. A book title: no.
2. **Do we search, sort, filter or check uniqueness on it in the database?** If yes, encrypting breaks that, so the answer is "not encrypted", with that reason written down.
3. **Is it a secret?** Compare-only (our own tokens): hash. Must be used again (a key for an outside service): encrypt.

Sensitive and only ever shown: encrypt. Otherwise: not, with the reason. Most columns end at "not sensitive" after question 1.

The answer is recorded in the same place as the [personal data sorting](../personal-data-has-a-purpose/register-guide.md), by the same column test: each column gets two answers, *personal or not* and *sensitive or not*. A sensitive column says **hashed**, **encrypted**, or **why not**. A column with no answer fails.

## Hash or encrypt

| The app needs to... | Store | Examples |
|---|---|---|
| Check that what arrives matches | A hash | Passwords, tokens people create (shown once, then only the hash), session and remember-this-device tokens, sign-in, invitation and reset links, one-time codes |
| Use the value again | Encrypted | A customer's key for an outside service |
| Show it back to a person | Encrypted | Notes about a person, private messages |

A hash cannot be turned back, so the app can compare but never recover: lose a token and the user makes a new one. Encryption can be turned back with the key, which is why the key is the whole story.

Use the current standard tools of the stack. For passwords, a slow hash made for passwords; for tokens that are long and random, a fast hash is enough; never your own scheme.

## What encryption costs

- **No searching, sorting, filtering or uniqueness checks** on the stored value. Where a lookup is needed ("find the account by this email"), store a separate keyed hash of the value for the lookup, and treat that as one more sensitive column.
- **The key must be kept safe and be rotatable.** Lose it and the data is gone; leak it and the encryption is gone.
- **Every read and write goes through the encrypting layer.** A path that skips it stores clear text silently, so a test of the stored bytes matters.

## Rotating a key

A key can always be rotated, with the app running, in steps that can each be undone until the last:

1. **Add the new key.** New writes use it; reads accept both.
2. **Re-encrypt in the background.** A job walks the stored values and rewrites each with the new key. It records where it is, so it can be stopped and resumed, and a value half-done is never lost.
3. **Check that nothing uses the old key.** A query or a scan counts the values still marked with it. The check is what ends the rotation, not a date.
4. **Retire the old key.** Remove it from the app's configuration.
5. **Keep it, out of use, until the last backup made with it has expired.** A restore from such a backup needs it. Then destroy it.

Each stored value says which key it was written with, so steps 1 to 3 are possible. Practise a rotation before the day it is forced, with a test that encrypts with one key, adds another, re-encrypts partway, stops, resumes, and reads everything.

## Where the key lives

- **Not beside the data.** The key is not in the database, not in its backups, not in the image the app runs from. Someone who gets the dump must not get the key with it.
- **Read at start.** The app takes the key from its environment or secret store when it starts, and refuses to start without it, so a missing key is a deployment failure, not a night of garbled data.
- **A second way in.** Losing the key loses the data, so its home must not depend on one person or one account. Either a second owner of the secret store's organisation, or a sealed offline copy held by whoever owns the data (a printed or offline copy, in a safe or with a lawyer). The copy is opened to recover, never to use daily.
- **On the list.** The key's entry on the [list of secrets](../../shared/self-describing-secrets/secrets-guide.md) says what it protects and points to its rotation steps, so a stranger can rotate it.

## Keeping decrypted values in

A decrypted value is as sensitive as the stored one was, and it travels further: through logs, error reports, caches, queues and debug output. Keep it out:

- Hold it in a variable only as long as the work needs it; do not cache it, in memory or elsewhere, beyond the request.
- Mark the fields so that a logger or an error reporter prints a placeholder; see [nothing fails silently](../../shared/nothing-fails-silently/errors-guide.md) for what an error report may carry.
- Test it: store a recognisable fake value, read it back, force an error, and search the log output, the captured error report and the cache for it.

## When a value is already stored in clear

Encrypt in place: add the encrypted column, copy in the background with the same resumable job as a rotation, switch reads, then drop the clear column. Treat any backup that holds the clear value as holding it until it expires.
