---
type: lookup-reference
title: 'acting-on-behalf.refusals-match-the-page in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# acting-on-behalf.refusals-match-the-page in Laravel

A feature test per write, over the shared actor table.

```php
it('refuses a direct approve with no detail', function (Actor $actor) {
    $this->actingAs($actor->user)
        ->postJson(route('expenses.approve', $this->expense))
        ->assertForbidden()
        ->assertJsonMissing(['reason']);
})->with('actors_without_approve');
```
