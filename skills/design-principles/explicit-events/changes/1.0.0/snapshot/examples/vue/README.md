---
type: binding-rule
title: Vue framework examples for Explicit Events
description: The rule in Vue — no requests inside watch callbacks, an awaited handler prop instead of emit, and the lint rule that checks it.
---

# Vue framework examples for Explicit Events

1. **No request inside a watcher.** Inside `watch`, `watchEffect`, `watchPostEffect` and `watchSyncEffect` callbacks there is no `router.*`, `axios.*`, `fetch` or form submit. A lint rule (a `no-restricted-syntax` selector or a small custom rule) checks it; existing offenders sit on a baseline that only shrinks.
2. **A handler prop, not `emit`, when the event starts work.** `emit` discards what a listener returns, so the component takes `onSave: () => Promise<string[] | void>` as a prop and calls it itself.
3. **Return sentences.** The handler returns `Promise<string[]>`: what a person sees change.

```vue
<!-- ✅ -->
<SaveButton :onSave="saveOrder">Save</SaveButton>

<script setup lang="ts">
const saveOrder = async (): Promise<string[]> => {
    await orderService.save(order.value);

    return ['The order was saved.'];
};
</script>

<!-- ❌ -->
<script setup lang="ts">
watch(filters, () => router.get('/orders', filters.value), { deep: true });
</script>
```

A `v-model` component can report its own change ("Status changed to Shipped.") from its label and new value; the handler's results come after it.
