---
type: how-to-guide
title: Safe Maintenance Mode in Laravel
description: What Laravel's own maintenance mode already stops, the setting it needs when there is more than one machine, and what is left to build - the check that says quiet, stopping at once, and the database as the lock.
---

# Safe Maintenance Mode in Laravel

Read in Laravel 13 and Horizon; the whole, with the lock, has not been built and proven here.

## What the framework already does

| Part | With `php artisan down` | Look out for |
|---|---|---|
| Requests | Status 503, with `Retry-After` when `--retry=60` is given | Exempted addresses, and `--secret`, which lets whoever knows it past the page and so also lets them write |
| Queue workers, Horizon's too | Take no new job; the one that is running finishes | Workers started with `--force`, or `force` in Horizon's settings |
| Scheduled tasks | Are skipped | Tasks marked `evenInMaintenanceMode()` |

So `down` is the drain, once every machine sees it. **By default it is a file on the one machine where the command ran.** With several machines, the setting is a cache they all share:

```
APP_MAINTENANCE_DRIVER=cache
APP_MAINTENANCE_STORE=redis
```

The store's default is the database. Choose another one: the lock would refuse turning the switch off again.

## What is left to build

- **The check.** A command that lists the jobs that are reserved and not finished, and the scheduled tasks that are running, and says quiet when there are none.
- **Stop now.** End the workers without waiting. Whatever they held is tried again later if its number of tries allows it, so a job must bear being run twice.
- **The lock.** With PostgreSQL there are two, set by a user that may:

```sql
-- a new connection starts read only; a session can still undo it for itself
ALTER ROLE library_app SET default_transaction_read_only = on;

-- nothing in the application can undo this one
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON ALL TABLES IN SCHEMA public FROM library_app;
```

Open connections keep what they started with, so after the first one they are ended (`pg_terminate_backend`). The second only holds when `library_app` does not own the tables.

A cache, a queue or a session kept in the database is written to by the framework itself, and is refused by the lock as well. Keep them elsewhere, or let the switch come first and the lock last.

## Messages from outside

Most senders try again after a 503, but not for long. After a longer closing, fetch from the source again what may have been sent meanwhile.
