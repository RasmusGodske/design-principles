---
type: how-to-guide
title: Nothing Is Exposed by Accident, on a Kubernetes platform
description: One design that answers the principle - levels that the platform offers, two doors of which only one is on the internet, entrances in the file that describes each system, a sign-in in front of everything, and groups in the repository. Open when choosing how to do it for a platform of your own.
---

# Nothing Is Exposed by Accident, on a Kubernetes platform

This is the design one small platform chose. The names are a library's. It is a design and not yet a report: say what you saw when you have built it.

## The levels

The platform's repository holds them, and only its owner changes them.

| Level | From where | Who is checked | On which door |
|---|---|---|---|
| `platform` | the private network | a person who runs the platform, at a sign-in of their own | private |
| `staff` | the private network | a person who signs in | private |
| `reading-room` | the library's own address | the screen, with an account of its own | public, with a list of addresses |
| `public` | anywhere | nobody | public |

A library without a private network has another table, and the rest stays the same.

## Two doors

There are two ways into the cluster: one with an address on the internet, and one without. A level lies on one of them. So a mistake in a line can put a system on the wrong level, but nothing on the private door can be reached from the internet, whatever the line says. The price is one more small load balancer.

Each door has its own part of the domain name. An address under `staff.library.example` exists only on the private door, and a line that joins it with a public level is refused.

## What a system writes

The file that describes a system on the platform has its entrances. Usually that is one line:

```yaml
name: catalogue
entrances:
  - { host: catalogue.staff.library.example, level: staff }
```

And the rare case, with a part that is different:

```yaml
name: opening-hours
entrances:
  - { host: hours.staff.library.example, level: staff }
  - { host: hours.library.example, path: /screen, level: reading-room }
  - { host: hours.library.example, path: /today, level: public, because: shown on the home page }
```

The platform makes the rest from it: the route, the name in the DNS, the certificate, the sign-in and the list of addresses. The system has none of these in its own files, and no right to make them.

**It lies in the platform's repository, and not in the system's.** It costs a pull request there for each new entrance. In return everything that can be reached is in one place, and whoever approves it is the one who answers for the platform.

## The sign-in in front

The door asks an identity provider about every request: who is this? Somebody who is not signed in is sent to the sign-in page and back. The system behind gets a request that already has a name, and need not know how it came about. Authentik, for example, can be asked in this way, and so can others.

A system that wants to can go further and use the same provider for its own sign-in (OpenID Connect). It then never keeps a password.

## Two sign-ins

Those who run the platform have a sign-in of their own. It is small, comes with the platform, and guards only what one runs the platform with: its screens, and the way in for agents that look at it. The staff never hear of it.

The staff's sign-in is a system on the platform like the others, and is only there when the library wants it. A platform that carries one program with users of its own needs only the first.

It costs one more thing to keep up to date. In return, whoever manages the staff has no power at all in the place that guards the platform.

## People, groups and systems

This is about the staff's sign-in.

- **In the repository:** which groups there are, which group may reach which system, and the accounts of systems. A change is reviewed.
- **On a screen:** the people, and who is in which group. Whoever takes on new staff does this, without knowing what a cluster is.
- **Groups stay coarse:** may this person reach this system? Who may change a loan is for the catalogue to say.

Whoever manages the people must not be able to make a group or change what one reaches. Try that with such an account before you lean on it.

## What is asked when something is added

An agent that adds a system asks its owner who needs to reach it, and from where, and picks the level. If none fits, it says so. It does not make one.
