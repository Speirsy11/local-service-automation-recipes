# Public-Safe Redaction Check

> Local checklist only. This is not approval to publish, push, create a remote, post, contact anyone, connect tools, deploy, spend, inspect private systems, process customer data, change accounts/credentials, or create payment flows.

Use this only as a local preflight if Charlie later asks whether the recipe pack could be made public-safe. Passing this checklist does **not** approve release.

## Must remain fictional

- [ ] `samples/fictional-service-business.md` uses only fictional entities and sample notes.
- [ ] Recipes contain no real customer names, addresses, phone numbers, emails, job details, invoice amounts, payment links, quote IDs, booking IDs, or account identifiers.
- [ ] Workflow skeletons use `connected_tools: []`, `auto_send: false`, and `human_review_required: true`.
- [ ] Demo output is fictional and stopped before external action.

## Remove or block before any public-safe prep

Mark `[blocked]` if any appear:

- [ ] credentials, tokens, API keys, secrets, private keys, session cookies, account IDs, production URLs, or dashboard links;
- [ ] real customer, supplier, employee, client, or lead data;
- [ ] real email/SMS/CRM/calendar/accounting/payment configuration;
- [ ] claims of guaranteed ROI, compliance, legal suitability, deliverability, revenue, payment collection, or customer response rates;
- [ ] instructions that imply auto-sending, auto-booking, auto-updating records, collecting payments, changing prices, or contacting anyone.

## File-by-file local review

- [ ] `README.md` states local-only and guardrails clearly.
- [ ] `docs/offer-snapshot.md` remains positioning-only and not a live offer.
- [ ] `docs/review-packet.md` blocks external action.
- [ ] `docs/safety-checklist.md` keeps human review gates explicit.
- [ ] `recipes/*.md` remain draft-only with fictional inputs.
- [ ] `workflows/*.skeleton.json` remain disconnected skeletons only.
- [ ] `scripts/demo-fixture.js` reads only local fictional fixtures.
- [ ] `package.json` remains private and has no publish/deploy scripts.

## Local verification commands

```bash
npm run check
npm run demo:fixture --silent
git diff --check
git status --short --branch
```

Sensitive-pattern grep is only a review aid. Expected matches should be guardrail language such as `customer data`, `credentials`, or `production URLs`; unexpected real values block the step.

## Stop condition

Stop and ask Charlie before doing anything if public-safe prep would require a remote, license decision, package metadata for publication, social copy, outreach, deployment, payment setup, real tool integration, or any non-fictional data.
