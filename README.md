# Local Service Automation Recipes

This repository is a **local starter artifact only**. It is not published, not pushed, not connected to n8n/Zapier, not a SaaS product, not outreach, and not permission to contact anyone, deploy anything, spend money, inspect private systems, process customer data, change accounts/credentials, or create payment flows.

## Purpose

A fictional recipe pack for small local service businesses that want safer automation ideas before connecting real tools. Every recipe is draft-only and human-reviewed by default.

## Included recipes

- `recipes/lead-intake-triage.md` — classify a fictional lead request and draft an internal follow-up note.
- `recipes/quote-follow-up-draft.md` — draft a follow-up message from fictional quote status notes without sending it.
- `recipes/invoice-reminder-draft.md` — draft an invoice reminder from fictional invoice notes without payment-system access.
- `docs/safety-checklist.md` — local approval and data-boundary checklist.
- `workflows/*.skeleton.json` — fictional draft-only workflow skeletons with no connected tools.
- `docs/review-packet.md` — review order, go/no-go criteria, and next local step.
- `docs/review-worksheet.md` — local scorecard for deciding whether to ask for one later approval-gated path.
- `docs/offer-snapshot.md` — local positioning draft for possible future packaging.
- `docs/public-safe-redaction-check.md` — local-only preflight for possible later public-safe prep.
- `samples/fictional-service-business.md` — fictional service-business context used by the recipes.
- `scripts/validate.js` — validates required files and guardrail language.
- `scripts/demo-fixture.js` — prints fictional draft-only demo outputs without connecting tools.

## Local verification

```bash
npm run check
npm run demo:fixture
```

`demo:fixture` prints fictional draft-only outputs only; it does not contact anyone, connect tools, read private systems, or change records.

## Guardrails

- Use fictional/sample data only.
- Do not connect email, SMS, CRM, calendar, accounting, payment, ads, analytics, or production systems.
- Do not auto-send messages; produce drafts for human review only.
- Do not scrape customer data, inboxes, private documents, or account dashboards.
- Do not promise ROI, legal compliance, deliverability, or customer response rates.
- Stop and mark `[blocked]` if a recipe needs private/customer data, credentials, deployment, spend, or external communication.

## Later revenue shape

After local review, this could become a small template pack, setup checklist, or paid automation-discovery service for local businesses. Any real workflow build, public release, outreach, tool connection, credential use, or paid offer requires Charlie's explicit approval first.
