---
type: binding-rule
title: Marking columns sensitive, neutral example
description: A small invented column sheet for a lending library showing the two answers, personal or not and sensitive or not, with hashed, encrypted or the reason.
---

# Marking columns sensitive, neutral example

The same sheet that sorts columns as personal or not records the second answer. Invented columns of a lending library.

```
members.name:          personal    sensitive: no
members.email:         personal    sensitive: no   (searched on sign-in; a lookup hash is separate)
members.email_lookup:  personal    sensitive: yes  hashed (keyed hash, for finding a member by email)
members.password:      personal    sensitive: yes  hashed (compare-only)
sessions.token:        not personal sensitive: yes hashed (compare-only)
api_tokens.token:      not personal sensitive: yes hashed (shown once when created)
sync_accounts.key:     not personal sensitive: yes encrypted (sent to the partner service)
loans.staff_note:      may contain personal  sensitive: yes encrypted (only shown, never searched)
loans.due_date:        not personal sensitive: no
books.title:           not personal sensitive: no
```

A column with no line fails the test, and a `sensitive: yes` line with neither `hashed`, `encrypted` nor a reason fails too.
