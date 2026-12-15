---
type: concept-explainer
title: Protected Sensitive Data
description: Why a value that would hurt someone if the database leaked is hashed when it is only compared and encrypted when it must be read back, how every column records that decision, and how the encryption key is kept, rotated and recovered. Open when adding a column that holds a secret or something private about a person, or when setting up, rotating or recovering an encryption key.
---

# Protected Sensitive Data

> **If the database leaks, the sensitive values in it are useless to whoever holds the dump: what is only compared is hashed, what must be read back is encrypted, and the key is never kept beside the data.**

Start with a story. A support tool shows staff a customer's notes, and a read-only query account was handed to an analyst. A backup is copied to a laptop. Disk encryption protects none of this: the disk is fine, and every reader sees the notes in clear text. The notes were health details. They were also stored, as everything is, in plain columns.

Disk encryption covers a stolen drive. Encrypting the value itself also covers a leaked dump, a leaked backup, and anyone who can read the database directly (support staff, read-only query tools). It costs something, and so it is decided column by column, not applied to everything.

## Scope

The rules cover **sensitive personal data** (health, private messages, notes about a person) **and secrets stored in the database** that are not personal data at all (a token a user creates, a customer's key for an outside service). Whether data is personal and how long it is kept is the question of [personal data has a purpose](../personal-data-has-a-purpose/README.md); this one asks only how the value is protected if the database leaks. Secrets in configuration, outside the database, are the subject of [self-describing secrets](../self-describing-secrets/README.md).

## The rules

### Hash or encrypt

1. **A value that is only ever compared is stored as a hash.** Passwords, session tokens, remember-this-device tokens, one-time codes, and the links sent for sign-in, invitation and reset are compared with what arrives and never read back. Passwords are hashed, never encrypted.
2. **A token that people create is shown once, and only its hash is kept.**
   Applies when: the app lets people create tokens for themselves.
3. **A value the app must use again is stored encrypted.** A customer's key for an outside service must be sent to it, so it cannot be hashed.
4. **A sensitive value that is only ever shown back to people is stored encrypted**, such as notes about a person.

### Deciding, column by column

5. **Every column is marked sensitive or not sensitive.** A new column without the mark fails a test.
6. **A sensitive column says whether it is hashed or encrypted, or why it is neither.** A column that is searched, sorted, filtered or checked for uniqueness in the database cannot be encrypted, and says so as the reason.

### The key

7. **The key can always be rotated**: a new key is added for writing, the old key stays for reading, and nothing is lost on the way.
8. **Values are re-encrypted with the new key by a background job that can be stopped and resumed.**
9. **An old key is retired only after a check shows that no stored value uses it.**
10. **A retired key is kept until the last backup made with it has expired.**
11. **The key is never kept next to the data**: not in the database, not in its backups, not in the image the app runs from.
12. **The app reads the key when it starts**, and does not start without it.
13. **The key's home has a second way in.** Losing the key loses the data, so the home of the key has two owners, or a sealed offline copy is held by whoever owns the data.
14. **The key is on the project's list of secrets and setup values.**
    Applies when: the project keeps a list of its secrets and setup values.

### Keeping decrypted values in

15. **A decrypted value never appears in logs, error reports or caches.**

How to decide, how to rotate and where to keep a key are in [the protection guide](protection-guide.md).

## Red flags

- A password, a session token or an invitation link readable in the database.
- A health note, a private message or an API key for an outside service in a plain column.
- The key in the same database, the same backup bucket, or a file inside the image.
- A key that has never been changed because nobody knows what would break.
- A single person who can open the place where the key lives.
- A decrypted value in an error report, or in a cache that outlives the request.

**Don't overdo it:**

- **Most columns need nothing.** A course title, a due date or a status is not sensitive, and the mark "not sensitive" is the whole decision.
- **Do not encrypt what you must search.** If a column is searched, sorted or filtered, either leave it clear and say why, or search on something else, such as a separate hash of the value (see the guide).
- **Do not invent a cipher.** Use the standard tools of the stack, with a key from outside the database.

## What this lens does not decide

- Which cipher or hash function, or how long a key is. These move with the years; follow the current advice of the stack's standard tools.
- Who may see a decrypted value. That is access control, see [acting on behalf](../acting-on-behalf/README.md).
- How long a value is kept, or who it belongs to. That is [personal data has a purpose](../personal-data-has-a-purpose/README.md).
