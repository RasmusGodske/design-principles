---
type: lookup-reference
title: Operations principles
description: 'The operations family: principles for how applications are run (hosting, data and recovery, access, isolation), with which lens applies when and how they relate.'
---

# Operations principles

This family is for **how applications are run**: where they are hosted, how their data is kept and recovered, who and what may reach what, and how one thing is kept apart from another. Each principle has a directory beside this file, `operations/<principle>/`, with the same inside as every principle.

A project adopts this family by name (see the coverage format); a project that says nothing does not, so a new principle here asks nothing of a project that only follows the others.

**How much of a principle applies follows the application's stakes**: how long it may be down and how much it may lose, answered in writing. "Losing everything is fine" is an answer too. [Known Stakes](./known-stakes/README.md) says how; read it first.

## The principles

| Principle | One-line | Governs | Doc |
|---|---|---|---|
| **Known Stakes** | Every system says in writing how long it may be down and how much it may lose, and a check holds that against what the platform delivers. | *How much* care a system gets, and who decides it | [known-stakes/](./known-stakes/README.md) |
| **Declared and Reviewed** | What runs is what the repository says; a change gets in only as a reviewed merge, and what differs is put back or found. | How the running system is *changed*, and how one knows it was not changed otherwise | [declared-and-reviewed/](./declared-and-reviewed/README.md) |
| **Failures Stay Contained** | Each system runs in a space of its own; it can neither reach the others nor take what they need, and the walls are tried on a schedule. | What one system can do to *another* | [failures-stay-contained/](./failures-stay-contained/README.md) |
| **Anything Can Be Rebuilt** | What runs can be built again on empty servers from the repository, the store of secrets and the copies of the data, and that is rehearsed and timed. | Whether *what runs* comes back after everything is lost | [anything-can-be-rebuilt/](./anything-can-be-rebuilt/README.md) |
| **Every Secret Has Its Place** | A secret nobody needs to know is made inside and stays there; one that may be needed back lies where a person can open it, and each system opens only its own. | Where the secrets of a running system *are kept*, and who can open them | [every-secret-has-its-place/](./every-secret-has-its-place/README.md) |
| **Nothing Is Exposed by Accident** | Every way into a system is written down, with from where and who is checked; what is not written down is shut, and public is a choice a person approved. | Which systems can be *reached*, from where, and by whom | [nothing-is-exposed-by-accident/](./nothing-is-exposed-by-accident/README.md) |
| **Don't Trust Your Host** | Whoever has the machines does not thereby have the data: disks, copies and traffic are encrypted, the inside is no permission, and what the host can still read is written down. | What the host, or whoever gets into it, can *read* | [dont-trust-your-host/](./dont-trust-your-host/README.md) |
| **Any Moment Can Be Restored** | Every change is shipped off-site; a restore builds a new database next to the damaged one, and the app opens only when a written check has passed. | Whether damaged data can be *brought back*, and how one knows it worked | [any-moment-can-be-restored/](./any-moment-can-be-restored/README.md) |
| **There Is Always a Way In** | On the worst day somebody can get in and repair it: written down, prepared, opened by a person, ending by itself, and shut the rest of the year. | Who gets in when *nothing else works*, and what must be decided about it beforehand | [there-is-always-a-way-in/](./there-is-always-a-way-in/README.md) |
| **Operators Can Look** | The people and agents who run a system see its state, logs and metrics without asking, and cannot change anything with that access. | Who may *see* the running system, and what they see | [operators-can-look/](./operators-can-look/README.md) |

## Which lens, when

| You are… | Reach for |
|---|---|
| Choosing servers, copies or backups, putting a system on a shared platform, or changing that platform | Known Stakes |
| Setting up how a system is deployed or changed, or about to fix something by hand on a running system | Declared and Reviewed |
| Putting several systems on the same servers, letting one system call another, or deciding what they share | Failures Stay Contained |
| Setting up a platform, moving a system to another place, or asking how long it takes to come back after losing everything | Anything Can Be Rebuilt |
| Giving a running system a password or a key, or choosing where secrets are kept | Every Secret Has Its Place |
| Giving a system an address, putting something on the internet or behind a private network, or deciding who may use an internal tool | Nothing Is Exposed by Accident |
| Choosing where a system runs, setting up its disks, backups or network, or hearing that a network is private and therefore safe | Don't Trust Your Host |
| Setting up a system or a platform, deciding who holds its highest keys, or standing outside something that is down | There Is Always a Way In |
| Setting up backups, writing or using a restore, or standing before damaged or deleted data | Any Moment Can Be Restored |
| Deciding what a developer or an agent may see of a running system, or giving one access to it | Operators Can Look |

## How they relate

- **Known Stakes** comes first. It asks for nothing to be built; the others read from it whether they apply, and how far they go.
- **Declared and Reviewed** says how everything but the data comes back, and any-moment-can-be-restored says how the data does. Its rule that people and agents can only read is what operators-can-look makes bearable.
- **Failures Stay Contained** is what lets a system with low stakes live beside one with high stakes. Its walls are described and put back like everything else, by declared-and-reviewed.
- **Anything Can Be Rebuilt** proves that declared-and-reviewed holds, and gives known-stakes the number a platform promises. It is about what runs; any-moment-can-be-restored is about the data.
- **Every Secret Has Its Place** continues the walls of failures-stay-contained into the store, and keeps the keys without which restored data cannot be read.
- **Nothing Is Exposed by Accident** is for whoever comes to a system, as failures-stay-contained is for the systems among themselves. Inside an application of one's own, url-paths-are-a-tree in the code family says the same about its paths.
- **Don't Trust Your Host** keeps every system from what it stands on, as failures-stay-contained keeps them from each other. Its keys lie where every-secret-has-its-place says, and a rebuild shows that they can be found.
- **Any Moment Can Be Restored** leans on one principle of the code family: the app must be able to stand still (safe-maintenance-mode). It is the last way back; retire-dont-erase, in the same family, is the first.
- **There Is Always a Way In** is the other kind of access than operators-can-look: rare, able to change things, and shut otherwise. What is done with it is written back, as declared-and-reviewed asks.
- **Operators Can Look** is how one finds out that a restore is needed. It gives no way to change anything, so the restore itself is another kind of access.
