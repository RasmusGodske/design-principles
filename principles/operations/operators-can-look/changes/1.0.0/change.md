---
description: A new principle in the operations family, Operators Can Look - the people and agents who run a system see its state, logs and metrics without asking, with an access of their own that cannot change anything and shows no secrets or personal data.
---

## What changed

A new principle, Operators Can Look, the second in the operations family. The people and agents who run a system can see its state, logs and metrics without asking for anything. That access cannot change anything, shows no secret values or personal data, and is each operator's own. Whether it shows enough is tested by breaking something on purpose. Three ways in are described, from a key that can only read to one place in front of everything, and a page shows it on one stack.

## Why

Most systems have one kind of access, the kind that can do everything. It is either kept from those who only need to look, who then wait for a person, or given to them, which is worse.

## How to migrate

Only a repository that adopts the operations family is asked anything.

1. Add a coverage file for each rule (`design-principles coverage init`).
2. Write down who the operators are, people and agents.
3. Give each of them an access that can only read, and take back the wider ones they used for looking.
4. Write the test that tries to change something and to read a secret, and must be refused.
5. Break something on purpose once, and see whether the cause can be found by looking.

## How to enforce

`operators-can-look.looking-changes-nothing` and `operators-can-look.no-secret-values-shown` are the two to start with: a few attempts that must be refused. `operators-can-look.enough-to-find-the-cause` is a drill a few times a year. `operators-can-look.each-operator-has-own-access` needs review. The enforcement pages give the ideas; no guide is written yet.
