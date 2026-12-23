---
type: lookup-reference
title: shells-and-page-layouts.shell-stays-in-place
description: What a mechanical check of the rule shells-and-page-layouts.shell-stays-in-place looks at, and why it exists.
---

# shells-and-page-layouts.shell-stays-in-place

The shell stays in place when you move between pages; only what's inside it changes.

## What it checks

A test in a browser: open a page, scroll the side menu down, open another page with the same shell through a link. The menu has not moved. Marking the menu's element before the move and finding the same mark after it says the same thing and depends less on the size of the window.

## Why

The screen looks right either way, so nobody sees the fault in a picture or in the code of one page. It shows only when you move.
