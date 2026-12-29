---
type: concept-explainer
title: Nothing Is Exposed by Accident
description: Every way into a system is written down as an entrance that says from where it can be reached and who is checked, what is not written down cannot be reached, being public is a choice a person approved, and every request inside has a name. Open when giving a system an address, when putting something on the internet or behind a private network, when deciding who may use an internal tool, or when nobody can say what can be reached from outside.
---

# Nothing Is Exposed by Accident

> **Every way in is written down, and says who may use it. What is not written down is shut.**

Start with a story. A travel agency has a tool for its own staff, where one can look up a booking and change it. It was built in a hurry, for eight people. It got an address so that they could reach it from home, and the sign-in was to come the week after. Then there was a fair, and a campaign. Two years later a stranger types a number into the address bar, and then the next number.

Nobody had decided that the tool should be open to the world. It was open because something had been forgotten.

Whether a system can be reached by strangers is too important to depend on whether somebody remembered. So it is turned around: something forgotten is something that nobody can reach.

## When it applies

Every system that somebody can call from another machine. What runs is often not your own code, and you cannot see to it that each program guards itself. So this is about what stands around the systems: which can be reached at all, from where, and who is stopped on the way.

Inside an application of your own the same thought holds for its paths; that is [URL Paths Are a Tree](../../code/url-paths-are-a-tree/README.md).

## What an entrance is

**An address at which something can be reached, and the answers to two questions: from where, and who is checked?**

The address is a host name. Usually that is the whole system: one name, one entrance. Now and then a part of it needs other answers, and then a path narrows it.

```
tool.staff.example.org             from the staff's network    a person, signed in
screens.example.org/departures     from the office             the screen itself
www.example.org                    from anywhere               nobody          public, approved by Mona
```

## The rules

### What there is

1. **Every way into a system is written down as an entrance.** All of them in one place, so that "what can be reached from outside?" is answered by reading one page.
2. **What is not written down cannot be reached.** Not "should not". A forgotten line leaves something shut, and somebody notices the same day. A forgotten lock can stay unnoticed for two years.
3. **Each entrance says from where it can be reached.** From a private network, from a list of addresses, from anywhere.
4. **Each entrance says who is checked there.** A person, a system, or nobody. One without the two answers is refused.

### What is public

5. **A public entrance is approved by a person, by name.** Public means that anybody may come and nobody is checked at the door. Many things should be. It is written with that word, with a reason, and it is never what one gets by saying nothing.

### Who comes in

6. **The check stands in front of the system, independent of it.** A stranger is stopped before the first request reaches it. So a fault in a tool is no way in for strangers, and a program that knows nothing of signing in is guarded like the others.
7. **Every request that is let in at a guarded entrance has the name of a person or a system.** Then one can see afterwards who did what.
8. **A system that calls another has an account of its own.** It never borrows a person's, and two systems never share one. So it can be taken away from one without disturbing the rest.
9. **All entrances meant for the same people ask one source who somebody is.** Whoever is taken out there stands outside all of them at once. Those who run the platform and those who use what runs on it are often not the same people, and then two sources, kept apart, are better than one: whoever manages the users cannot give themselves the keys to the platform. What an application does with users of its own, behind a public entrance, is its own business.

### So that it is done

10. **A guarded entrance takes less work to make than a public one.** The safe choice is the easiest one. Whoever is in a hurry, person or agent, takes the shortest way, and then that one must be the right one.

## Offer a few levels, and let systems choose

The easiest way to all of this: **whoever runs the platform makes a few levels, each with a name and with all its protection, and a system only picks one.** "Staff", "office", "public". The protection is set once, in one place, and holds for everything on that level without exceptions. A system that needs something else gets a new level, made by whoever owns the platform, and not an exception from an old one.

A system cannot weaken its level, only choose another, and that is a line somebody reads. And whoever wants to know whether everything is as it should be looks at three or four levels, not at forty systems.

## What a person must decide

Whoever sets a system up, an agent too, **asks the owner these questions, and does not answer them alone**:

| Question | Some answers |
|---|---|
| Who needs to reach it? | the staff · one other system · customers · everybody |
| From where? | a private network · the office · anywhere |
| Who is checked? | a person who signs in · a system with its account · nobody |
| Is a part of it different from the rest? | mostly no · one path that a screen shows |
| Is anything public, and why? | no · yes, because … |
| Do those who run the platform sign in where its users do? | no, somewhere of their own · yes, we are three people |

## Red flags

- "It is only internal", about something with an address on the internet.
- "The sign-in comes later."
- Nobody can say what can be reached from outside without trying.
- The list of what is guarded, instead of the list of what is not.
- A setting that must be remembered for something to be safe.
- "The program has its own sign-in", about a program somebody else wrote.
- Two systems talk to each other with a person's password.
- It took a day to put a tool behind the sign-in, and five minutes to put it on the internet.

**Don't overdo it:**

- **Most systems have one entrance.** Begin with the whole system, and narrow by path only when a part really needs other answers.
- **Three or four levels are enough.** With ten, nobody knows the difference, and the choice is an accident again.
- **Public is not a fault.** A home page behind a sign-in is of no use to anybody.

## How it relates

- [Failures Stay Contained](../failures-stay-contained/README.md) shuts the ways between systems in the same way: no way unless it is described. This one is about who comes to a system, and with which name.
- [Don't Trust Your Host](../dont-trust-your-host/README.md) says why "from the private network" is an answer to *from where*, and never to *who*.
- [Declared and Reviewed](../declared-and-reviewed/README.md) is how the list of entrances is kept true, and how a new one is approved.
- [Every Secret Has Its Place](../every-secret-has-its-place/README.md) keeps the key to a system's own account.
- [There Is Always a Way In](../there-is-always-a-way-in/README.md): the entrance for the worst day is none of these, and must not need the source that says who somebody is.
- [URL Paths Are a Tree](../../code/url-paths-are-a-tree/README.md) is the same thought inside an application.

## What this lens does not decide

- Which levels there are, and what they are called.
- Whether there is a private network at all. A sign-in in front, open to the internet, is a normal answer.
- Where people are registered, and whether applications use the same source for their own users.
- What somebody may do once inside. The application decides that.
