---
type: concept-explainer
title: Shells and Page Layouts
description: Why every page is one shell (the frame that stays when you move between pages) and one page layout (how this one page is arranged), both picked from the project's own short list with a guide for each, and why something new is decided before a page uses it. Open before building a page or a screen, changing the frame around pages, or adding a shell, a page layout or a variant.
---

# Shells and Page Layouts

> **A page is two things: the frame that stays when you move on, the shell, and the way this one page is arranged inside it, the page layout. The project has a short list of both, each with a guide, and a page picks one of each.**

Start with a story. A library's tool has a page for each book, with the title at the top left and the buttons at the top right. Somebody builds the page for a member. Nobody told them how a page is arranged here, so they decide: the buttons go under the name, and the way back is a link above it. The page for a loan gets a third arrangement. Each page is fine alone. Together they make the reader look for the same button in three places.

The frame has the same trouble. Every page brings its own copy of the side menu, so opening a book far down a long menu builds a new menu, scrolled back to the top.

And when somebody asks "which kind of page is this?", there is no word to answer with. Two words help: **which shell, and which page layout?**

## The two words

- **The shell** is the frame around the pages: the side menu, the header, the breadcrumbs, who is signed in.
- **The page layout** is how one page is arranged inside the frame: where its title is, where its buttons are, what comes under them.

```
┌──────────┬──────────────────────────────────┐
│ shell:   │ shell: header, breadcrumbs       │
│ menu     ├──────────────────────────────────┤
│          │ page layout                      │
│ Books    │   title                 buttons  │
│ Members  │   filters                        │
│ Loans    │   the list                       │
└──────────┴──────────────────────────────────┘
```

Some tools say "layout" for the frame, and some say "template" for the inside. That is why this principle always says the whole word, *page layout*.

A page here is something you move to: a page in a browser, a screen in a phone app. A dialog opens on top of a page, and is not one here.

## The rules

1. **Every page is one shell and one page layout, both picked from the project's own list.** The list is short and in one place. Whoever builds a page starts by picking, not by arranging.
2. **The shell holds what stays when you move between pages; the page layout holds what belongs to this one page.** The question to ask of each thing: when I open the next page, should this still be here? The menu, yes. The button that deletes this book, no. Breadcrumbs sit in the shell, and the page tells it what they say.
3. **The shell stays in place when you move between pages; only what's inside it changes.** It is not taken down and built again. The menu stays scrolled where it was, a search half typed is still there, and the next page is quicker to show.
4. **Every shell and page layout has its own guide.** It is where a builder reads how to use it, so that nobody has to work it out from other pages. How the guide is made is the project's choice.
5. **A page layout has a few fixed variants, all described in its guide.** A list may come plain, with tabs, or with a few figures above it. Those are choices with names. A page picks one, and does not adjust the page layout in a way of its own.
6. **Shells may look different, but they're built from the same shared parts.** The staff's side of a tool may have another menu and another colour than the members' side. The menu, the header and the breadcrumbs are still the same parts, so an improvement to one reaches every shell.
7. **A page layout doesn't know which shell it's in. Its guide says where it fits.** The same list page works in the staff's shell and in the members'. Some fit only some places, and then the guide says so: one made for a wide screen does not fit a phone.
8. **If nothing on the list fits, a new shell, page layout or variant is decided first, never made up on the page.** Say what is missing and which one came closest. Then whoever decides such things in the project decides, it goes on the list with its guide, and the page picks it.

## What a good guide usually answers

Advice, not a rule:

- What is it for, and what is it not for? Which other one should be used then?
- What goes where, and what is left out?
- Which variants are there, and when is each one right?
- Where does it fit: which shells, which sizes of screen?

A page of text can do it. Drawings or live examples are another way. [The library's example](examples/neutral/README.md) shows a whole list and one guide.

## A phone, and a module with a page of its own kind

**A phone has a shell and page layouts of its own.** Its menu is often a bar at the bottom, and a list there is not a squeezed table. Two short lists are easier to use than one list where everything bends to fit both.

**One part of the system may need a page layout nobody else needs.** The library's floor plan, with shelves you can move, is one. It may live with the part that knows about shelves. It is still on the same list, with a guide, so that a builder finds it and sees what it is for.

## Red flags

- A page that places its own title and buttons, though a page layout has a place for them.
- "It is like the list page, but I moved the filters": a variant nobody decided.
- A menu that jumps back to the top, or a header that blinks, when you open another page.
- A page layout with a question in it about which part of the system it is in.
- Two shells, each with its own copy of the side menu.
- A guide that lists what can be set, but not when to use it.

**Don't overdo it:**

- **A page layout is a frame, not a cage.** What goes inside it is the page's own, and [Group by Meaning](../group-by-meaning/README.md) helps with that.
- **Few is the point.** With twenty page layouts, nobody knows which one to pick. Look for a variant first.
- **A page layout that has only one form is fine.** Variants are for when they are needed.
- **A page may be the only one of its kind.** A sign-in page has a small shell and a page layout that nothing else uses. They are on the list all the same.

## How it is checked

A script checks that every page names a shell and starts with a page layout, both from the list. Old pages that do not yet are written on a list that only gets shorter. A test checks that the shell stays: scroll the menu, open another page, and the menu has not moved. Whether the page picked the *right* page layout takes a reviewer, who holds the page against the guides.

[A worked example on one stack](examples/vue/README.md) shows a page before and after its shell stays. Open it when your pages wrap themselves in their frame.

## How it relates

- [Same Thing, Same Way](../same-thing-same-way/README.md) makes pages use the shared components and the same words for the same act. This principle is about the frame and the arrangement those components sit in.
- [Page Purpose](../page-purpose/README.md) says what a page is for. Read the purpose first: "find a book" points to the list, "change this book" to the form.
- [Component Packages](../../code/component-packages/README.md) decides in which folder shells and page layouts live, and keeps them free of requests to the server.

## What this lens does not decide

- Which shells and page layouts a project has, what they are called, or what they look like.
- Who decides that a new one is needed.
- What the guide is written or drawn with.

## Where this comes from

The idea is old and widely used, under different names:

- One large design system for business software has a *shell* with a bar that is always visible, and *floorplans*: standard page layouts such as a list and a page about one object. An app that fits none of them is called *freestyle*: [Best practices for designing apps](https://www.sap.com/design-system/fiori-design-web/v1-96/discover/sap-products/sap-s4hana-only/best-practices-for-designing-sap-fiori-apps).
- Another calls the frame the *UI shell*, made of a header, a left panel and a right panel: [UI shell](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/guidelines).
- A design system for shops has full-page *templates* for the inside: a list of things, the details of one, the settings: [Patterns](https://shopify.dev/docs/api/app-home/latest/patterns).
- Atomic design calls the arrangement of a page a *template*: [Atomic design, chapter 2](https://atomicdesign.bradfrost.com/chapter-2/).
- Some use *layout* for the outer part, the areas for navigation and content: [Layout](https://atlassian.design/components/navigation-system/layout).
