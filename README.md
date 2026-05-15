# LocalFlow

**LocalFlow gives small local businesses simple automation recipe drafts.**

It is a local starter artifact only: a recipe pack for common admin workflows: lead triage, quote follow-ups, and invoice reminder drafts. It does not connect to email, SMS, CRM, calendars, accounting, payments, or automation tools.

## Who it is for

Developers or consultants exploring simple automation ideas for local service businesses without touching real customer systems.

## How to use it

1. Read the fictional business example: `samples/fictional-service-business.md`
2. Review recipes in `recipes/`
3. Inspect workflow skeletons in `workflows/`
4. Run the local demo:

```bash
npm run check
npm run demo:fixture
```

The demo prints fictional draft outputs only.

## Included recipes

- Lead Intake Triage
- Quote Follow-Up Draft
- Invoice Reminder Draft

## What it produces

- Draft internal notes
- Draft customer message text for human review
- Disconnected JSON workflow skeletons
- Safety checklist and review worksheet

## Safety rule

Use fictional/sample data only. Do not connect email, SMS, CRM, calendar, accounting, payment, ads, analytics, n8n, Zapier, or production systems. No tools connected. No customer data processed. Every recipe is draft-only and requires human review.
