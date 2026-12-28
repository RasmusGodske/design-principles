---
type: concept-explainer
title: Every Secret Has Its Place
description: A secret that nobody needs to know is made inside the running system and never leaves it, one that may be needed back lies where a person can open it, none lies readable in a repository, and each system can open only its own. Open when a running system needs a password or a key, when choosing where secrets are kept, or when deciding who and what may read them.
---

# Every Secret Has Its Place

> **A secret that nobody needs to know never leaves the running system. One that may be needed back lies where a person can open it.**

Start with a story. A library's system scrambles what members write to the librarians, with a key that was made when the system was set up. It was made inside the system, and that was thought of as safe: no person ever saw it. Then the servers are lost. The system is built again, the database is brought back from its copy, and everything is there. Only the letters from the members cannot be read. The new system made itself a new key, just as neatly as the first time.

The password to the database had been made in the same way, and there it was exactly right. Nobody missed the old one for a second.

The two look the same in a list of secrets. The difference is what happens the day they are gone.

## Two kinds

Ask of each secret: **if it vanished today, could the system just make a new one?**

| | Yes | No |
|---|---|---|
| For example | the password between a program and its own database | the key that scrambles what is stored, a key somebody else has given you |
| Who needs to know it? | no person, ever | a person, on the day it is needed back |
| Its place | made inside the running system, and it stays there | a store outside the system, where a person can open it |
| When it is lost | a new one is made | it is fetched from the store |

Most systems have a handful of each. It is quite all right to keep the first kind in the store too. It is never all right to keep the second kind only inside.

## The rules

### Its place

1. **No secret lies readable in a repository.** Its name does, so that one can see what a system needs. A scrambled secret may lie there, when the key that opens it does not.
2. **A secret that no person needs to know is made by the running system itself.** Then nobody can leak it, and nobody has to pass it on.
3. **A secret that may be needed back is kept outside the running system, where a person can open it.** Outside means a place that survives the loss of everything that runs.

### Who can open it

4. **The key a system has to the store opens only that system's own secrets.** Otherwise the walls between systems end at the store.
5. **The key to the store is the only secret that is handed over by hand.** All the others are fetched with it. It is written down which one it is, since it is the one that nothing can fetch.

### Living with it

6. **A running system keeps working while the store is away.** It uses what it fetched last. The store is needed for something new, and not for every minute.
7. **A secret can be replaced while the system runs.** For a while both the old and the new one work. A secret that can only be replaced at night, by the one who knows how, is not replaced.
8. **A key that lets somebody into a running system stops working by itself.** Its last day is decided when it is made. A key that was forgotten somewhere is then only a key for some days.

## An example

What the loans system needs, as its repository says it. There is no value anywhere:

```
database-password     made inside, 40 characters
letters-key           from the store, "library loans / letters key"
mail-service-key      from the store, "library loans / mail service"
first key             handed over when the space was made, opens "library loans" and nothing else
```

The first line can be lost tonight. The second is the one that the story was about.

## Two traps

**Something else remembers it.** A database remembers the password it was made with. If only the program's copy is lost and a new one is made, the two no longer match, and the program is locked out. So "can be made again" means: made again on both sides. Try it once, before it happens.

**The scrambled copy in the repository.** It is fine, and it has two edges. Whoever once had the key can read every old version, for ever, so replacing the key is not enough: the secrets are replaced too. And the key that opens them all is itself a secret of the second kind.

## Red flags

- A secret on the list, and nobody can say which of the two kinds it is.
- One key to the store for the whole platform, "since only we use it".
- A value typed into the running system by hand, "just until it is in the store".
- The key that scrambles the backups lies in the backup.
- A key for a colleague or an agent that has no last day.
- The store is down, and so is everything else.

## How it relates

- [Self-Describing Secrets](../../shared/self-describing-secrets/README.md) says what a secret is called, what is written about it, and that one that is costly to lose has one home. This principle says where that home is for a running system, and who can open it.
- [Failures Stay Contained](../failures-stay-contained/README.md) builds the walls between systems. Rule 4 is the same wall in the store.
- [Any Moment Can Be Restored](../any-moment-can-be-restored/README.md) brings back the data. Without the keys of the second kind it brings back something that nobody can read.
- [Anything Can Be Rebuilt](../anything-can-be-rebuilt/README.md) is where a secret of the second kind that was kept only inside is found missing. Its check reads something that was scrambled before.
- [Operators Can Look](../operators-can-look/README.md) shows that a secret exists, and never its value.

## What this lens does not decide

- Which store it is. A password manager made for programs, a vault, or scrambled files with the key somewhere else can all follow the rules.
- How often a secret is replaced. That follows the stakes.
- Which people may open the store.
