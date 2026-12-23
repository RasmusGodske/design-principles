---
type: lookup-reference
title: shells-and-page-layouts.shell-holds-what-stays
description: The question a reviewer asks about the rule shells-and-page-layouts.shell-holds-what-stays, and why it exists.
---

# shells-and-page-layouts.shell-holds-what-stays

The shell holds what stays when you move between pages.

## What it checks

A reviewer reads a changed shell and asks of each thing in it: when I open the next page, should this still be here? Something only one page needs belongs on that page. What a page must tell the shell, such as its breadcrumbs, is handed over by the page.

## Why

A shell that knows about single pages grows a special case for each of them, and every page then pays for all the others.
