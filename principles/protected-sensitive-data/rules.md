---
type: lookup-reference
title: Protected Sensitive Data — rules
description: Every rule of Protected Sensitive Data, each as one statement with its stable key.
---

# Protected Sensitive Data — rules

## Rules

- `protected-sensitive-data.compare-only-is-hashed`: A value that is only ever compared is stored as a hash.
- `protected-sensitive-data.created-token-shown-once`: A token that people create is shown once, and only its hash is kept.
  Applies when: the app lets people create tokens for themselves.
- `protected-sensitive-data.reused-value-is-encrypted`: A value the app must use again is stored encrypted.
- `protected-sensitive-data.shown-only-value-is-encrypted`: A sensitive value that is only ever shown back to people is stored encrypted.
- `protected-sensitive-data.every-column-marked-sensitive`: Every column is marked sensitive or not sensitive.
- `protected-sensitive-data.sensitive-column-names-its-protection`: A sensitive column says whether it is hashed or encrypted, or why it is neither.
- `protected-sensitive-data.key-can-be-rotated`: The encryption key can always be rotated without losing data.
- `protected-sensitive-data.rotation-reencrypts-in-background`: Values are re-encrypted with the new key by a background job that can be stopped and resumed.
- `protected-sensitive-data.old-key-retired-only-when-unused`: An old key is retired only after a check shows that no stored value uses it.
- `protected-sensitive-data.retired-key-kept-for-backups`: A retired key is kept until the last backup made with it has expired.
- `protected-sensitive-data.key-not-next-to-data`: The key is never kept in the database, in its backups or in the image the app runs from.
- `protected-sensitive-data.key-read-at-start-required`: The app reads the key when it starts and does not start without it.
- `protected-sensitive-data.key-home-has-second-way-in`: The key has a home with a second way in: a second owner of the secret store, or a sealed offline copy held by whoever owns the data.
- `protected-sensitive-data.key-on-secrets-list`: The key is on the project's list of secrets and setup values.
  Applies when: the project keeps a list of its secrets and setup values.
- `protected-sensitive-data.decrypted-value-stays-out-of-logs`: A decrypted value never appears in logs, error reports or caches.

## Retired

None yet.
