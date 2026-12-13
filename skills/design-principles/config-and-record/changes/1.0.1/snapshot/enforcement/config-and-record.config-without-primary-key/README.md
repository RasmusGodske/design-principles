---
type: lookup-reference
title: config-and-record.config-without-primary-key
description: The question a reviewer asks for the rule "The pure value of a Config carries no database primary key."
---

# config-and-record.config-without-primary-key

> The pure value of a Config carries no database primary key.

## What it checks

Look at the value that is serialized and handed to another environment. Does it contain the stored row id? If it does, the portable artifact is tied to one database.

## Why

The key-free value is the shareable artifact; a stored key only says where this copy happens to live.
