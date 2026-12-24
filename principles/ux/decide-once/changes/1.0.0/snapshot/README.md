---
type: concept-explainer
title: Decide Once
description: Why a choice about what a person sees or does that more than one page will face is asked once, answered once for each situation and kind of screen, kept on the project's own list under a stable key, and pointed to by every page that rests on it. Open before building, changing or reviewing a page, a form, a list or a dialog, and before making a choice the next page will face too.
---

# Decide Once

> **A choice the next page will face too is made once: written down as a question, answered for each situation, and followed everywhere. Every page points to the answers it rests on.**

Start with a story. A library's tool gets a page for adding a copy of a book. The form has two fields, and the builder opens it in a dialog. The form for a new member also has two fields, and gets a page of its own. For a new shelf, the fields unfold in the middle of the page. Each builder chose something sensible. Nobody chose for the library.

Later somebody decides that small forms open in a dialog. Which pages must change? Nobody knows, because no page says that it made this choice.

Two things were missing: the answer, and a way to find everything that rests on it.

## The words

| Word | What it is | Example |
|---|---|---|
| **Question** | what has to be decided, with a description | where does a form open? |
| **Situation** | the case you are in; you find out which one, you do not pick the one you like | the form is small |
| **Screen** | the kind of screen it is seen on | a phone |
| **Answer** | what is built | a sheet that comes up from the bottom |
| **UX decision** | all of it together, under one key | `form-placement.small@phone` |

It reads as one sentence: the *question* is where a form opens; in this *situation*, a small form, on this *screen*, a phone, the *answer* is a sheet from the bottom.

The project's own list of these is its **UX decisions**. Use that term wherever something points to one, so that a search for it finds them all.

**This principle gives no answers.** It does not say that a small form belongs in a dialog, or how many fields are few. It says that the project decides, once, and then does as it decided.

## The rules

1. **A choice that more than one page will face is a question on the project's list.** It is added when the first builder meets it, before the page is built, not after the third page has made its own.
2. **Every question has a description.** It says what the question covers, and what it doesn't. The second part matters most, since that is where a builder would guess.
3. **In every case a question covers, exactly one of its situations fits.** Two builders with the same case end up in the same place. A situation is about what can happen, not what is there today: a list that can grow long is long from the first day, or the page changes shape when one more item arrives.
4. **Every situation has one answer for each kind of screen the project supports.** The situation is the same on a phone. Only the answer looks different. A project used on one kind of screen writes one answer.
5. **Every UX decision has a key that names the question, the situation and the screen, never the answer.** Then the answer can change and the key stays true.
6. **A key is never renamed, and never used again for something else.** One that is no longer needed is retired.
7. **A page or a shared component points, by key, to every UX decision it rests on.** That is what makes a change findable.
8. **What is built is what the answer says.**
9. **A page gets no exception.** If the answer does not fit, the list is changed first: a new situation, another limit, another answer. Then it holds everywhere.

## The key

```
form-placement . small @ phone
question         situation  screen
```

- **The question names what is decided.** It completes "we decide the ...": the form placement, the collection display. A name such as "form size" describes the case, and belongs after the dot.
- **The situation completes "when ...".** When the form is small.
- **No answer in it.** Not "small forms in dialogs". No numbers either, since the limit may move.
- **Two levels before the screen, and no more.** If a third seems needed, there is one more situation, or there are really two questions.
- **The project lists its kinds of screen once.** Only those can come after the `@`.

A page is seen on every screen, so it points to `form-placement.small` and rests on all its answers. Something made for one screen only, such as the sheet itself, points to `form-placement.small@phone`.

| You change | You look for |
|---|---|
| how small forms look on a phone | `form-placement.small@phone` |
| small forms | `form-placement.small` |
| where forms open at all | `form-placement` |
| everything made for a phone | `@phone` |

## Red flags

- "I did it like the page next to it." Which one, and who decided that one?
- Two pages that solve the same thing in two ways, both with a good reason.
- A key with the answer in it.
- A builder who has to ask which of two situations a form is.
- A page that points to a UX decision and does something else.
- An answer changed on the list, and nobody looked at the pages that rest on it.
- An empty list in a project with twenty pages.

**Don't overdo it:**

- **Not every choice is a question.** One that only this page will ever face is just made. The test is whether the next page will face it too.
- **Begin with few.** A handful covers most pages. [The library's example](examples/neutral/README.md) shows five that many projects meet.
- **Few situations per question.** With eight, choosing the right one is a judgement again.
- **A changed answer needs no big day.** The pages that do not follow it yet go on a list that only gets shorter.

## How it is checked

How is the project's choice. Three layers work well together:

- **A script** reads the list and the pages. It fails a key that is not on the list, a situation without an answer for one of the screens, and a key that disappeared without being retired. It can also print everything that rests on a key.
- **The shared components** ask which UX decision they are used for, and refuse one that they are not the answer to. A dialog for forms does not accept the situation whose answer is a page.
- **A reviewer** looks at a picture of the page and asks what a script can't: is it true that this list stays small? Does the page do what the answer says? And did it make a choice the next page will face, without adding it to the list?

[An example for one stack](examples/vue/README.md) shows how the first two can look.

## How it relates

- [Same Thing, Same Way](../same-thing-same-way/README.md) says that pages are built from the shared components, with the same words in the same places. This principle is about when to use which, and writes that down.
- [Shells and Page Layouts](../shells-and-page-layouts/README.md) does the same for the frame around a page and its arrangement: a short list, picked from, changed before a page differs. This principle covers the choices inside.
- [Every State Is Designed](../every-state-is-designed/README.md), [Every Action Answers](../every-action-answers/README.md) and [Mistakes Are Hard to Make](../mistakes-are-hard-to-make/README.md) say what must be there: a reason for an empty list, an answer to an action, a confirmation that matches the damage. How the project shows it is a question for the list.
- [Page Purpose](../page-purpose/README.md) says what a page is for. Its written purpose is a good place to point to UX decisions from.

## What this lens does not decide

- Which questions a project has, and what it answers.
- Who decides.
- Where the list lives and what it is written in, as long as it is one place.
- How any of it is enforced.
