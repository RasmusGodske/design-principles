---
type: lookup-reference
title: 'acting-on-behalf.unopenable-is-not-found in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# acting-on-behalf.unopenable-is-not-found in Laravel

A Pest dataset of actors, shared by every on-behalf service's tests.

```php
it('answers not found for actors who may not open it', function (Actor $actor) {
    $missing = fn () => $this->service->open($actor, 999999);
    $hidden  = fn () => $this->service->open($actor, $this->secretRecord->id);
    expect($hidden)->toThrow(NotFound::class);
    expect($missing)->toThrow(NotFound::class);
})->with('actors_who_may_not_open');
```
