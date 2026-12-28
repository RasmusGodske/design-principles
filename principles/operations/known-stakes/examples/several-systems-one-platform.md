---
type: concept-explainer
title: "Example: Several Systems, One Platform"
description: The stakes files of a booking system, a lunch list, a door display and the platform under them, what the check says when they fit, and what it says after a server is taken away. The field names are one way to write it.
---

# Example: Several Systems, One Platform

The top of each file is what the check reads. The words below it are for people. The field names are one way to write it, not part of the principle.

## The booking system

```
---
system: booking
may-be-down: 4h
may-lose: 5m
relied-on-by: the front desk, weekdays 8 to 17
code: reviewed, our own
depends-on:
  text-messages: { needed: no, promises: 99.9 % a month }
told-when-down: Ida, then the front desk
owner: Ida
look-again: in a year
---

The front desk can write bookings on paper for a morning, and has done it. After that they lose
track of who is coming. A lost booking means a guest at the door with no room, so little may be lost.

Text messages are a convenience: without them, bookings still work.
```

## The lunch list

```
---
system: lunch-list
may-be-down: 1 week
may-lose: everything
relied-on-by: whoever eats lunch
code: built in an afternoon
told-when-down: nobody
owner: Ida
look-again: in a year
---

If it is gone, people ask the kitchen. It is not backed up, on purpose.
```

## The platform

```
---
platform: shared
servers: 3
back-after-one-server-dies: 2m    last tried: May
back-after-losing-everything: 3h  last tried: March
backed-up: every minute, to another provider
owner: Jonas
look-again: in a year
---
```

## A system that can wait longer when everything is lost

The door display shows guests which room to go to. When it is dark for more than an hour, a queue forms. If the whole platform is gone, somebody stands at the door with a list, and that works for a day.

```
---
system: door-display
may-be-down: 1h
may-be-down-if-all-is-lost: 1 day
may-lose: 1 day
owner: Ida
look-again: in a year
---
```

Without the second time it would not fit a platform that needs three hours to be built again.

## What the check says

```
booking      may be down 4h    platform: 2m, 3h     fits
             may lose 5m       platform: 1m         fits
lunch-list   may be down 1w    platform: 2m, 3h     fits
             may lose all      platform: 1m         fits
door-display may be down 1h    platform: 2m         fits
             if all lost 1d    platform: 3h         fits
             may lose 1d       platform: 1m         fits
```

Then Jonas wants to save money, and opens a pull request that goes down to one server. With one server, a dead server and losing everything are the same event, and he knows from an earlier try that the rebuild then takes a day.

```
booking      may be down 4h    platform: 24h        DOES NOT FIT
lunch-list   may be down 1w    platform: 24h        fits
door-display may be down 1h    platform: 24h        DOES NOT FIT
             if all lost 1d    platform: 24h        fits
```

Nobody touched the booking system or the display. The check still stops the change, because it runs on both sides. There are three honest ways on:

- keep the three servers;
- move the two somewhere that delivers what they need;
- ask Ida whether a day would do after all. She owns the answers, so they are hers to change, and her reasons are in the files.
