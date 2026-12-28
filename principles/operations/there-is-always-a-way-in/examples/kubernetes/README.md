---
type: how-to-guide
title: There Is Always a Way In, on a Kubernetes platform
description: One worked answer to the questions - a firewall that is shut, a container with every tool in it, an account that is ready and has no key, a script that takes one short key and makes another that ends, and a page that an agent can read to whoever is in a hurry. Open when choosing how to do it for a platform of your own.
---

# There Is Always a Way In, on a Kubernetes platform

This is how one small platform answers the questions. The names are a library's. Your answers may be others: the principle asks that they are decided, and not that they are these.

## What was decided

| Question | Answer | Why |
|---|---|---|
| How exposed? | the cluster has a public address, and a firewall that is shut. It is opened for one address on the day | Jonas must get in from anywhere. A private network would be one more thing to run, and to repair |
| Who may open it? | Jonas; Ida when he is away | two people, by name |
| Who may be let in? | also an agent, on the day | it finds most faults faster, and Jonas can be on a train |
| How long? | four hours | an evening. A new key is made in a minute if it takes longer |
| What shuts it? | the script when it ends, and a job in the cluster after six hours | the second is for the evening when somebody forgets |
| What else does it need? | the store of keys, the code host, and the provider's own page. If the store is away: the printed key in the safe | none of the three runs on the platform |
| How often is it tried? | every ninety days | keys and tools change faster than one thinks |

## What is ready beforehand

- **The repository has a container for development** with every tool in the right version, and an agent. Whoever clones it on any machine has the same thing a few minutes later. Nobody looks for the right version of a tool on a bad day.
- **The store has an area of its own for the highest keys**: the one to the cluster, the one to the servers underneath, the one to the provider's firewall.
- **An account for a machine may read that area, and has no key.** It can do nothing until somebody makes one for it. Everything about its rights was decided on a calm day.
- **A script**, in the repository, that is tried on a schedule.
- **A page**, beside the script. `AGENTS.md` points to it, so that an agent that is opened in the container and told "the cluster is down" finds it by itself and goes through it with whoever sits there.

## The day

```
1  Clone the repository on any machine, and open its container.
2  Tell the agent in it what is wrong. It opens docs/way-in.md and reads you the next step.
3  In the store: make a key for the account "library way in", ending after four hours.
4  Run  ./way-in  and paste that one key.

      What do you need?
        1  what runs on the cluster     most faults. Start here
        2  the servers underneath       only when the cluster does not answer. Can erase a server
      For how long? (10 minutes to 8 hours) 4h
      What for? (written into the log) nothing starts since the upgrade

      ok   the firewall is open for this address, and for nobody else
      ok   a key for level 1, until 18:40, is in ~/.way-in
      The agent can start now. End it with:  ./way-in --shut

5  The agent repairs, or you do.
6  ./way-in --shut   ends the key and shuts the firewall.
7  What was changed goes into the repository the same day.
```

## What matters in the script

- **It takes one key, and gets the rest from the store itself.** Copying three long keys by hand, in a hurry, is where they end up in a chat or in a file.
- **The key is asked for without showing it**, and it is not an argument of a command, where it would stay in the history.
- **The highest keys are only in its memory.** What it writes to the disk is the key that ends, and that lies outside the repository, so that it cannot be committed.
- **The agent never sees the key either.** Its tools are pointed at the file. It needs to use it, and not to read it.
- **It says no** to a time that is too long, since the cluster does not.
- **It shuts at the end**, also when it is stopped halfway.

How the key that ends is made: [the guide](../../enforcement/there-is-always-a-way-in.ends-by-itself/kubernetes.md).

## The page

At the top the answers, which [a small check](../../enforcement/there-is-always-a-way-in.written-where-it-is-found/script.md) reads, then the steps above, and at the end the list of tries:

```
---
who-may-open-it: Jonas, and Ida when he is away
keys-are-kept: the store, area "way in"
let-in: whoever opened it, and an agent on the day
open-to: the one address it was opened for
shut-by: a job after six hours, and the script when it ends
ends-after: four hours
also-needs: the store. If it is away too, the printed key in the safe
tried-every: 90
---

| Day | Who | How it went |
|---|---|---|
| <day> | Ida | failed: the container was built for another kind of processor |
| <day> | Ida | worked, 6 minutes |
```

## What has been tried, and what has not

- **Tried on a small cluster:** the key for level 1. It ends when it should, it can be ended earlier, and the cluster would have agreed to one for a year.
- **Tried on files:** the check of the page.
- **Not tried yet when this was written:** the whole way from a new machine, the firewall, and level 2.

## Left out on purpose

**Saying yes on a phone.** An agent could ask, a message comes, and one press lets it in. It is tempting. But whatever does that holds the power to let somebody in every day of the year, it must run somewhere that is not the platform, and it needs a way in of its own. The library decided to do without until the simple way has been used a few times.
