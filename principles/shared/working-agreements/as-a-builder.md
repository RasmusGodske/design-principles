---
type: how-to-guide
title: Working With Agreements as a Builder
description: 'What a builder (an agent or a person) does with working agreements while it works: read the index, open only the agreements whose read-when matches the work, run the listed checks, and raise what is not its to decide. Open before you change code in a repository that has working agreements.'
---

# Working With Agreements as a Builder

> The idea is in the [README](./README.md). This page is what to do with it while you work.

1. **Open the root index first** (`working-agreements/README.md`), every time you start. It is short on purpose. When you work inside a module, its `README.md` also lists every agreement under it, so reading that is enough for that part.
2. **Read the ones marked read always.** They hold what applies to every change: what you may decide alone, and who approves and merges.
3. **For each other link, compare its read-when with the files you will touch.** Open the ones that match. Skip the rest: that is what the read-when is for, and reading everything to be safe is a failure of the index, not a virtue.
4. **When you open an agreement, do what it says before you change the code:** run its listed checks in order, and note what each one found.
5. **When something is not yours to decide, raise it** the way the repository's root agreements say to ask a person. Say what you found and which agreement or check it falls under. Asking is not stopping: if the question does not block the work, carry on with the parts that do not depend on the answer and come back when it is answered; if it does, stop at that change.
6. **Say in the pull request what you were asked to do**, and, if an agreement applied, what you checked and what you asked. A reviewer compares the change with this account.
7. **If you meet a collaboration rule that exists only in someone's words, write it down** as an agreement ([creating and updating](./creating-and-updating.md)), or tell the person that it should be one. A pull request that adds or changes an agreement always waits for the owner's decision and says so.
8. **Each rule is at one of two levels:** *ask first* (run it by the person before you do it) or *say it in the pull request* (you may do it, but state it plainly in the description).

An agreement never replaces judgement about the code; it tells you where your judgement is not the one that counts.
