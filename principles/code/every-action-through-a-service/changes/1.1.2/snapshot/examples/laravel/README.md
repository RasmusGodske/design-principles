---
type: binding-rule
title: Laravel framework examples for Every Action Through a Service
description: The service names, folders and the action check support module in Laravel spelling.
---

# Laravel framework examples for Every Action Through a Service

The [principle](../../README.md) names roles; this page spells them for Laravel. Services live in the module's `Services/` (internal) or `Public/Services/` (published), one class per file, and their names are the ones the principle gives: `CarQueryService`, `CarCreationService`, `CarUpdateService`, `CarDeletionService`, `CarCreationOnBehalfService`, `BillingAuthorizationService`. Method names are camelCase (`mayUpdateThisInvoice`, `canUpdate`).

## The action check support module

Under `app/Modules/Support/Modules/Runtime/Modules/ActionCheck/`:

```php
final class Refusal
{
    public function __construct(
        public readonly string $reasonKey,   // stable: 'invoice.archived'
        public readonly string $message,     // for people: 'Archived invoices cannot be changed.'
    ) {}
}

final class ActionCheck
{
    public static function allowed(): self;
    public static function refused(RefusalReason $reason): self;

    public function isAllowed(): bool;
    public function refusal(): ?Refusal;

    /** The first refusal of several checks, or allowed. */
    public static function firstRefusal(self ...$checks): self;
}
```

Each module's reasons are a backed enum implementing the `RefusalReason` contract:

```php
enum InvoiceRefusalReason: string implements RefusalReason
{
    case Archived = 'invoice.archived';
    case NotOnTeam = 'invoice.not_on_team';

    public function message(): string
    {
        return match ($this) {
            self::Archived => 'Archived invoices cannot be changed.',
            self::NotOnTeam => 'Only members of the invoice\'s team can change it.',
        };
    }
}
```

The on-behalf service combines the checks:

```php
ActionCheck::firstRefusal(
    $this->authorization->mayUpdateThisInvoice($actor, $invoice),
    $this->updates->canUpdate($invoice),
);
```

Do not use Laravel Gates or Policies for this: they return a bool, and a refusal needs a reason. Services are plain classes resolved by constructor injection and called explicitly.
