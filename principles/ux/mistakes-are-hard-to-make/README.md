---
type: concept-explainer
title: Mistakes Are Hard to Make
description: Why every field shows what a valid value looks like, offers a choice where the answers are fixed, checks the value before it is sent, and accepts the obvious variations of it - and why the effort to confirm an action grows with what it destroys. Open before building, changing or reviewing a form, a field, or anything that removes or changes data for good.
---

# Mistakes Are Hard to Make

> **Make the right value easy to enter and the wrong one hard, and make the effort to confirm an action match the damage it can do.**

Start with a story. A page asks for "Organisation". Nothing says whether that is a name, a full name or an address, the field is empty, and nothing checks it. A person pastes the whole web address of their organisation, presses Save, and gets an error from the server a few seconds later. The page had everything it needed to help: it knew what a valid value looks like, and the value it was given held the right one.

Next door, removing one copy of a book and deleting a member with twelve years of loans both ask the same "Are you sure?". People learn to click through it, and one day they click through the wrong one.

## The rules

### Getting the value right

1. **Every free-text field shows what a valid value looks like before anything is typed.** A hint under the field stays visible while typing; a placeholder inside it gives the feel of a value but disappears at the first key, so it is a help, not the only one. "The 8 digits on the back of the card, for example 4521 0093" leaves nobody guessing.
2. **A field with a fixed set of valid answers offers them to choose from, not a box to type in.** A branch is picked from the branches; an organisation is picked from the ones the person can reach. What cannot be typed cannot be typed wrong.
3. **A value's format is checked on the screen before it is sent, against the same rules the server enforces.** The check on the screen is there to help; the check on the server is the one that counts, and both use the same rules, so they never disagree. A field is checked when the person leaves it or sends the form, not at every key while they are still typing.
4. **A field accepts the obvious variations of a valid value as that value.** Spaces in a card number are dropped; a pasted web address gives up the name inside it; "tomorrow" is a date. When the system knows what was meant, it does not make the person fix it.

### Confirming what cannot be taken back

5. **The effort to confirm an action grows with how much it destroys and whether it can be undone.** A ladder, decided by two questions: can it be undone, and how much does it reach?
   - It can be undone: no question at all; offer the way back instead.
   - It cannot, and it touches one small thing: one confirmation that says what will happen ("Remove copy 2 of The Long Winter? Its loan history stays.").
   - It cannot, and it reaches a lot, or other people: the person types the name of what goes ("Type the member's name to delete them and their 12 years of loans").
   - It changes who can get in, money, or a whole account: the person proves it is them again.
   A confirmation names the consequences, not only the action, or it is clicked through. Too little effort lets a slip through; too much teaches people to stop reading. The server enforces the rung as well, so a step cannot be skipped by calling it directly.

Three more habits keep mistakes rare, without being rules of their own: a sensible default, so the easy path is the right one (the branch the person works at is already chosen); a failed save keeps everything that was typed; and a button that destroys stands apart from the ones that do not, and looks different from them.

## Red flags

- An empty text field with a label and nothing else.
- A free text box for something that has a fixed list of answers.
- A format error that appears only after the server has answered.
- "Invalid value" for a value with an extra space in it.
- The same "Are you sure?" for removing one small thing and deleting a whole account.
- A confirmation that names the action but not what it takes with it.
- A form that empties itself when saving fails.

**Don't overdo it:**

- **A hint is a few words, not a paragraph.** An example value is often all it takes.
- **Forgive only what is obvious.** Guessing what someone meant from something unclear makes a new mistake.
- **Most actions need no confirmation.** Undo, or nothing at all, is right for everything that can be taken back.

## How it is checked

A script can make the shared text field refuse to render without a hint or a placeholder, and can check that every use of the shared danger button states its rung. The rest needs a reviewer: could this text box have been a choice; does the screen check what the server checks; does a pasted or spaced value come through; and is each destructive action on the right rung, with the consequences named? Whether the right actions use the danger button at all is for the reviewer too: no script can tell what a plain button destroys.

## How it relates

- [Every State Is Designed](../every-state-is-designed/README.md) decides how an error is worded once a mistake has happened; this principle is about making it not happen.
- [Every Action Answers](../every-action-answers/README.md) makes an action show what happened; this decides whether the action should have asked first.
- [Safe Deletion](../../code/safe-deletion/README.md) decides how deletion works underneath; the ladder here is what the person goes through before it.

## What this lens does not decide

- What the hint, the picker or the confirmation look like.
- Who may do an action at all: that is decided elsewhere.
- How long an undo stays available.

## Where this comes from

- The fifth of the ten usability heuristics is error prevention: eliminate error-prone conditions, or check for them and confirm before acting: [10 usability heuristics for user interface design](https://www.nngroup.com/articles/ten-usability-heuristics/).
- Errors are slips (the right goal, the wrong action) and mistakes (a wrong idea of how it works): [Preventing user errors: slips](https://www.nngroup.com/articles/slips/) and [mistakes](https://www.nngroup.com/articles/user-mistakes/).
- Hints inside a field disappear as the person types: [Placeholders in form fields are harmful](https://www.nngroup.com/articles/form-design-placeholders/).
