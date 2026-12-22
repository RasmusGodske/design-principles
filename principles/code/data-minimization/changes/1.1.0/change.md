---
description: Three new rules - data from another system is passed on field by field, a failed call is logged as its error only, and personal data is taken out of that error first.
---

## What changed

A fifth discipline, "Data from another system is picked, field by field", with three rules: `data-minimization.outside-data-picked-by-field`, `data-minimization.failed-call-logs-only-the-error` and `data-minimization.logged-error-message-scrubbed`. A litmus test goes with it.

## Why

The principle covered what is stored and what is scrubbed. Data that was only handed on, to a screen, a file, a log or an agent, fell between them: a whole answer could travel on without anybody deciding so.

## How to migrate

List the places that receive an answer from another system. Give each a type or a list with the fields in use, and hand on only that. Then search the error handling for logging of whole answers, and keep the code and the message, with personal data taken out. Add a coverage file for each of the three keys.

## How to enforce

All three need a reviewer. For the first, a test that adds an unknown field to a fake answer shows whether it stops.
