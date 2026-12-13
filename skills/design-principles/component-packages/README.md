---
type: binding-rule
title: Component Packages
description: How a frontend's visual components are organised into pure packages — a generic one and a domain one, with a thin connected layer beside them — how to decide where a component belongs, the shape of a component's folder, purity and what may import what, what a component page holds, how to add, change or promote a component, and what can be checked.
---

# Component Packages

> **Visual components live in pure packages: inputs in, events out, no knowledge of the server. A component is a folder whose index is its public surface and whose page describes it. Whatever talks to the server stays outside the packages, in a thin connected layer that wraps the pure part.**

The frontend counterpart of [deep modules](../deep-modules/README.md): the same ideas (an explicit public surface, private parts that stay private, a README that says what the module hides) applied to components, plus one rule of its own: purity, so a component can be shown, tested and designed with nothing of the application around it.

## The layers, and what stays connected

| Layer | Holds | Knows |
|---|---|---|
| **generic package** | Building blocks that know nothing of any product's domain: buttons, inputs, tables, dialogs, page frames, tokens. | Only itself and its listed third-party libraries. |
| **domain package** | Pure components and whole pure pages specific to this product's domain. Its tree is the deep-module tree (`modules/`, `public/`, `components/`, `pages/`). | The generic package, and its own domain's words. |
| **connected layer** | Only proper twins: the page that loads data and renders a pure page, the form wrapper that owns the request and renders the pure form, stores, route helpers. Mirrors the domain package by path and stays thin. **Not a package**: no manifest, no component pages. | Everything above, and the server. |
| **legacy folder** | A component that could not be split cleanly, or whose split needs an owner's decision: moved here whole, working exactly as before. **Only shrinking**: nothing new may be added, and it is done when it is empty. | Everything. |
| **the older app** | Code that has not been through this convention. It stays where it is until it is touched. | Everything. |

The trees mirror each other by path, one per kind of code of a module, so a module has the same path in every tree that holds something of it (never `invoice` in one and `invoices` in another).

**Where does a component belong?** Ask in this order; the first yes decides.

1. Does it make a request, navigate, read page data, a store or a route helper? → **connected layer**. Split it (the four kinds below): the pure part goes in a package, the connected twin wraps it; one that cannot be split yet goes to the legacy folder.
2. Does it know a concept of this product (an invoice, a quote, a customer's role)? → **domain package**, in the module of that concept.
3. Otherwise, it is a generic building block → **generic package**.

A generic component that starts to need a domain word has moved: make it generic again (a prop, a slot) or move it to the domain package.

**The package is held to the full standard; the app is not.** Inside a package every rule below holds with no baseline and no exception: a check that finds a problem there fails, and the problem is fixed, not listed. The app is not fully migrated and may keep its leftovers, but only on lists that may only shrink. An agent working inside a package fixes what it finds; an agent working in the app shrinks a list when it touches a listed file.

**The generic package names no product.** Not in code, comments, sample data or file names, so nothing in it changes if the product's name does. Sample data uses invented names and reserved example domains.

## A component is a folder

```
button/
├── index                    ← the public surface: only what it exports may be imported from outside
├── button                   ← the component, exported by the index
├── button.styles            ← a private part: only this folder imports it
├── button.fixtures          ← sample data, typed against the inputs; pure
├── button.harness           ← the test helper that renders it and finds its parts
├── button.test              ← tests, beside the component; never published
└── page                     ← the component page (below), with its example screens beside it
```

- **Outside the folder, import the folder**, never a file in it. Inside a package, a component imports another component the same way. Besides the index, a component's fixtures and its test harness may be imported from outside (from tests and examples).
- **Private parts stay private.** Any other file is used by this folder only. When a part proves useful elsewhere, promote it (below).
- **Fixtures** are plain data with no call to a backend. A page's examples, the tests and any design tool import the same fixture instead of inventing rows.

## Purity: what may import what

Everything in a package is **pure**: inputs in, events out, no knowledge of the server. This holds for test files too: a test may also import test libraries, never the app, the request library or the route helper. A test proves a generic component works with *whatever* link is injected, using the package's own stand-in; the proof that the app's real link fits lives in the app.

| From | May import |
|---|---|
| generic package | its own files; third-party packages listed in its own manifest. Never the app, the domain package, the request library, the route helper. |
| domain package | itself (by folder), the generic package (by folder), vendor libraries. Never the connected layer or the legacy folder, the request library, stores, route helpers, and never the app at all: what a pure file needs from the app is either pure and moves into the package, or it is passed in as a prop. |
| connected layer, legacy folder | anything above, by folder, and each other; never a package's private parts. |
| the older app | anything above, by folder; never a package's private parts. |

Inside the generic package the layers keep their direction: patterns and shells may use primitives, primitives never use patterns. Something a pure component needs from the framework (a link component) is **injected**, never imported.

## What is not pure never enters the package

Four kinds of file are not pure; each has one treatment, and the connected side of it is thin:

1. **It submits or changes something on the server.** Split it: the *pure part* takes inputs and emits an action event (`submitAction`, with the values as payload); its *connected twin* owns the form helper, the request and the route, and renders the pure part. The pure part is what has a page and fixtures.
2. **It is a routed page.** Its markup becomes a *pure page* in the package's `pages/`: page data as inputs, events out. The routed page stays in the connected layer and shrinks to: inputs in (typed with the generated types), the pure page rendered, its events turned into requests.
3. **It only links.** A link needs the framework's link component and an address: it is pure. The link component is injected; the address is a prop, built by the connected side.
4. **It reads global page data** (the signed-in user, the organisation, flash messages, the current URL). It takes what it needs as inputs. The connected twin reads the page data and passes them.

**The legacy folder holds what cannot be split cleanly.** A file too tangled to split in one step, or whose split needs a decision of the owner (a design question, not a mechanical one), moves whole to the legacy folder, the same module path as the other trees, and keeps working exactly as it does today. Rules:

- **Nothing new is ever added there.** A list names every file under it; a check fails for a file on disk that is not listed and for a listed file that is gone, and CI fails a change whose list holds a file the base branch's list did not (so the list only shrinks). A file leaves by being split: its pure part goes to the domain package, its twin to the connected layer.
- **One table in its README**: the file, why it is there, what would unblock it. Every file of the list has a row.
- **Decisions the owner must make** are collected on one item grouped by kind of question, each with a recommendation, so the owner answers a handful of questions and not one for each file.
- **The connected layer therefore holds only proper twins**: a file there renders a pure part from a package and owns the requests. A connected file with its own markup that a pure component could hold is a finding.

Nothing is ever in the legacy folder that is inside a package.

**Shared helpers** a pure file uses (date and currency formatting, class helpers, a pure composable) are pure files too: a pure helper moves into the package, in the module that owns the concept, and every user imports it from there. A helper that is connected stays in the app, and a file that needs it is connected, or takes the result as a prop. A package file importing from the app is the signal that something was missed.

**Generated types** the backend produces for the frontend, when pure components need them at run time (enums), live inside the domain package in a folder of their own that is private and never edited by hand. The generic package never imports them: a generic component knows no domain type.

**A component enters a package together with its page and its fixtures**, in the same change as its module. What has no page yet is not in the package yet; there is no list of missing pages.

## A component page

Every component folder holds a page: short text and example screens ("artboards", one file each), shown by whatever tool the project uses and read by agents. Writing one follows a single guide in the project; the shape is:

- **The page, in order:** what it is, when to use it, when not to (naming what to use instead), rules for whoever uses it, its parts (composites only), its variants (one example each, captioned with when to use it), its states (a component that shows data must show empty and loading), and optionally how it is used.
- **Examples** take their data from the component's fixtures and render with nothing of an app around them.
- **Generic words only** (no product terms) in generic pages, examples and fixtures.
- **Links** between pages say why to go there.
- **Inputs, slots and events are never written in a page**: they are read from the code, and written down they drift.
- **Each folder** of the generic package has a page that explains the folder and how to choose in it, not a list of its components.

## How to

- **Find a component first.** Read the pages of the folders that could hold it. One that almost fits is extended, not worked around.
- **When none fits, propose; never build a generic component silently.** A new generic component is earned: it is known to be needed everywhere (a button, a dialog), or the same shape is about to be built a second time, or its bugs keep coming back, or it wraps a vendor widget used directly around the app. Then propose it to the person who owns the components (its name, folder, what it is for, and which existing code moves onto it) before building it. Without such a signal, build it in the page or module that needs it and say so.
- **A new generic component is done when its consumers have moved.** The hand-rolled copies it replaces are deleted in the same change, or what remains is deprecated and visible.
- **Add a component.** Decide the package (above). Make the folder with its index, the component, its test and its page with examples. Add fixtures when the component shows data.
- **Change a component.** Change the code and its test; update the page only where what it is for, or its examples, changed. A breaking change to its inputs breaks its fixtures and examples loudly, which is the point: fix them in the same change.
- **Promote a private part.** When a second folder needs it, export it from the folder's index; when it stands on its own, give it a folder, an index and a page of its own. Never import the part across folders.
- **Deprecate.** Say in the page's text that it is deprecated and what to use instead (with a link), and how to move off it, and add the import ban in the app's lint. Delete it when its last use is gone.

## What can be checked

A rule whose check is not there yet is a gap to close, never a rule to ignore. Suggestions for each; [framework examples](examples/) for your stack names tools.

| Rule | Check |
|---|---|
| A package is pure, tests included | an import restriction in the package's lint configuration; its compiler and test configurations know no app path, so such an import does not resolve |
| A package imports only third-party libraries its manifest lists | a small script in the package |
| The generic package names no product | a script over the package's files, run with the product's name from configuration |
| A component folder has an index; an import goes through a folder's index | a script in the package (inside) and in the app's lint (from outside) |
| The layers keep their direction | the package's lint configuration |
| The domain package imports neither the connected layer nor the legacy folder | the app's lint |
| The trees mirror: a frontend module path exists in the backend modules, or is on a list that only shrinks | a script in the app |
| The legacy folder only shrinks | the list, its README rows, and a CI comparison with the base branch |
| A component folder has a page, pages are valid, links resolve, examples render | a script over the pages and a test that renders every example |
| Fixtures match the inputs | the package's type check |
| Where a component belongs (generic, domain, connected) | none: a review question, helped by the purity checks, which reject a connected component in a package |
