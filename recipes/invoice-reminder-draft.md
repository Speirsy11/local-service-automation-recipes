# Recipe — Invoice Reminder Draft

> Fictional draft-only recipe. This is not approval to access accounting systems, payment processors, bank data, or real invoices.

## Goal

Draft a courteous invoice reminder from fictional invoice notes while avoiding payment-system access.

## Fictional input

- Invoice status: pending / overdue / disputed / paid in fictional notes
- Days since fictional due date:
- Internal context:

## Draft output

- Suggested reminder tone: gentle / clear / stop and review
- Draft reminder:
- Human review notes:
- Stop condition:

## Automation boundary

Allowed locally:

- draft fictional reminder copy;
- identify when a disputed invoice should be reviewed manually;
- mark missing context as `not reviewed`.

Blocked without explicit approval:

- reading accounting or payment systems;
- sending reminders;
- changing payment terms;
- adding fees;
- referencing real invoice numbers, amounts, customer names, or payment links.

## Human review gate

A human must confirm status, amount, customer relationship, and wording before any reminder is sent.
