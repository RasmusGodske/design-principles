---
type: how-to-guide
title: Reviewing Against Working Agreements
description: 'How a reviewer (an agent or a person) uses working agreements: establish what the change was asked to do, find the agreements that apply to the files it touches, check the change against them, and report a broken agreement as a finding that names the agreement. Open when you review a change.'
---

# Reviewing Against Working Agreements

> The idea is in the [README](./README.md). This page is what a reviewer checks.

1. **Establish what the change was asked to do** from the pull request's description (and the task it names, as the description quotes it). A pull request that does not say is itself a finding: without it, a wanted change and an unrequested one look the same.
2. **Find the agreements that apply.** Open the root index; take the read-always ones, and the others whose read-when matches the files in the diff.
3. **Check the change against each.** For a module agreement, check that the listed checks were done and that what they found is in the pull request. For a boundary, check the diff stays inside it.
4. **A pull request that adds or changes an agreement** must say so, and waits for the owner's decision; if it does not say, that is a **must fix**.
5. **Report a break as a finding that names the agreement by path**, what it required and what the change did, and says either **undo it** or **needs a decision from** the person the agreement names, and why. An unrequested change of behaviour is a **must fix**.
6. **A gap is an observation, not a violation.** When something looks like an unasked decision and no agreement covers it, put it under *Not covered by a rule*: it is a candidate for a new agreement ([creating and updating](./creating-and-updating.md)).

## Reviewing an added or changed agreement

When the change itself adds or changes an agreement, review the agreement too, as the thing under review. Check that:

1. **It is really an agreement:** it says who decides, not how to write code. A coding rule belongs in a principle or a rule.
2. **It is placed by the one rule:** in the deepest folder that contains all the code it governs, and not duplicated in a sibling.
3. **Its read-when is narrow enough** that unrelated work skips it, and the same words are in the file and in every index that links it.
4. **Each rule has a level**, *ask first* or *say it in the pull request*, and a module agreement's checks are concrete and verifiable: where to look, what to look for, in order.
5. **It traces to a person's decision** that the pull request names. An agreement an agent wrote from its own idea of what should be agreed is not one yet.

A miss is a finding. The pull request still waits for the owner's decision either way: the review informs it, and never replaces it.

The reviewer carries no agreement of its own. If the repository has none for the case, the reviewer cannot invent one; it says so, and the gap is closed by writing the agreement.
