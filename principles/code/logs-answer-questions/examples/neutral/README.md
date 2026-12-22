---
type: binding-rule
title: Logs answer questions, neutral example
description: One night in the log of an invented library - its declared log events, the run that charges overdue fees, a problem that is logged once, and a request whose job keeps its trace id.
---

# Logs answer questions, neutral example

A library that lends books, invented.

## The module declares its log events

```
module Fees

log events FeeEvents:
    FeeCharged       "fee-charged"         info     loan, reason, daysLate
    FeeNotCharged    "fee-not-charged"     warning  loan, member, reason
    FeeWaived        "fee-waived"          info     loan
    FeeRunFinished   "fee-run-finished"    info     charged, skippedByReason, seconds
```

The list of every log event in the application is generated from declarations like this one. A line with a name nobody declared does not compile, or fails a test.

## The nightly run

2,000 fees are due. The log gets two lines, not 2,000:

```
info     fee-run-finished   charged=1999  skippedByReason={card-expired: 1}  seconds=41
                            trace=7f3a  actor=system  startedBy=nightly-fees
                            trigger=scheduled-task  entryPoint=ChargeOverdueFees
warning  fee-not-charged    loan=977  member=3021  reason=card-expired
                            trace=7f3a  (the rest as above)
```

The question behind the second line: "why was this member not charged?", asked by the librarian who does the accounts. The member is an id. Whoever may see the name looks it up.

## A problem is logged once

```
# the payment client cannot handle a refused card: it passes the problem on, and logs nothing
charge(card):
    answer = bank.charge(card)
    if answer.refused: raise CardRefused(answer.code)

# the fee run can: it skips the loan, and logs it
for loan in overdue:
    try: charge(loan.member.card)
    on CardRefused as refusal: log.warning(FeeEvents.FeeNotCharged, loan: loan.id, member: loan.member.id, reason: refusal.code)
```

Had nothing handled it, the outermost layer would have logged it once, as an error, and alerted somebody.

## A request that starts a job

A librarian waives a fee, and a job sends the member a letter. Both lines carry the same trace. The second log event belongs to the module that sends letters:

```
info   fee-waived    loan=812  trace=c41d  actor=person:17  onBehalfOf=person:17  trigger=web-request  entryPoint=WaiveFeeHandler
info   letter-sent   loan=812  trace=c41d  actor=person:17  onBehalfOf=person:17  trigger=queued-job   entryPoint=SendLetter
```

The trace id and the actor were set once, where the request came in, and travelled with the job. Whether the librarian may waive a fee was decided from the actor passed to the service, never from these fields.
