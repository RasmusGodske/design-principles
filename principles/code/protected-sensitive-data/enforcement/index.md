---
type: index
title: Protected Sensitive Data — enforcement
description: How each rule of Protected Sensitive Data can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Protected Sensitive Data — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `protected-sensitive-data.compare-only-is-hashed`: a test that stores a recognisable fake password and token through the normal path and checks the stored value is a hash and not the fake value.
- `protected-sensitive-data.reused-value-is-encrypted`: a test that stores a recognisable fake key through the normal path and checks the stored bytes do not contain it, and that reading returns it.
- `protected-sensitive-data.shown-only-value-is-encrypted`: the same test over each sensitive column marked encrypted, run from the column list.
- `protected-sensitive-data.every-column-marked-sensitive`: the column test shared with the personal data principle: every column of the real schema has the second answer, and a column without one fails, naming it.
- `protected-sensitive-data.sensitive-column-names-its-protection`: the same test: a sensitive column with neither "hashed" nor "encrypted" nor a reason fails; where it says hashed or encrypted, the protection test above covers it.
- `protected-sensitive-data.key-can-be-rotated`: a test that encrypts with one key, adds a second, and reads everything with both; it must pass before the project ships.
- `protected-sensitive-data.old-key-retired-only-when-unused`: a query or scan counting stored values still written with the old key, and a retire step that refuses while the count is above zero.
- `protected-sensitive-data.key-not-next-to-data`: a scan of the schema, a dump, and the built image for the key (or a recognisable fake in its place), failing if found.
- `protected-sensitive-data.app-does-not-start-without-key`: a test that starts the app without the key and expects it to refuse; the app reads the key when it starts.
- `protected-sensitive-data.key-on-secrets-list`: the list check of the secrets principle, run over the name of the encryption key the app is configured with.
- `protected-sensitive-data.decrypted-value-stays-out-of-logs`: a test that stores a recognisable fake value, reads it, forces an error, and searches the log output, the captured error report and the cache for it.

## Needs review

- `protected-sensitive-data.created-token-shown-once`: a reviewer creates a token, reads the response once, then looks for any way to see it again.
- `protected-sensitive-data.rotation-reencrypts-in-background`: a reviewer reads the job: where does it record its progress, and what happens when it is killed halfway?
- `protected-sensitive-data.retired-key-kept-for-backups`: a reviewer asks for each retired key: which is the newest backup made with it, and when does it expire?
- `protected-sensitive-data.key-home-has-second-way-in`: a reviewer asks: if the person who set this up is gone, who can open the key, and has that been tried?

## Not worth enforcing

(none)
