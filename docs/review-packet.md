# Local Review Packet

> Internal/local review only. This is not approval to publish, push, contact anyone, connect tools, deploy anything, spend money, inspect private systems, process customer data, or create a paid offer.

## Current status

- Local/private repo only.
- Fictional sample only.
- No remote configured or pushed.
- No tools connected.
- No customer data processed.
- No outreach, deployment, spend, payment setup, or account changes.

## Review order

1. Read `README.md` for purpose and guardrails.
2. Read `samples/fictional-service-business.md` for the fictional data boundary.
3. Review `recipes/lead-intake-triage.md`.
4. Review `recipes/quote-follow-up-draft.md`.
5. Review `recipes/invoice-reminder-draft.md`.
6. Review `docs/safety-checklist.md` for approval gates and release blockers.
7. Review `docs/offer-snapshot.md` for local positioning and fit/poor-fit signals.
8. Review `docs/public-safe-redaction-check.md` if considering any future public-safe prep.
9. Fill `docs/review-worksheet.md` locally if deciding whether to ask for one later approval-gated path.
10. Inspect the three `workflows/*.skeleton.json` files and confirm `connected_tools` is empty and `auto_send` is false.
11. Run `npm run check`.
12. Run `npm run demo:fixture` and confirm the output is fictional, draft-only, and stopped before external action.

## Go / no-go criteria

Continue locally if:

- recipes are understandable without tool connections;
- all outputs are draft-only and human-reviewed;
- blocked actions are obvious before any real data is used;
- each recipe can be demonstrated with fictional inputs.

Stop or rethink if:

- value depends on live customer/account data;
- recipes imply auto-send or production updates;
- pricing/payment/customer commitments are generated without human approval;
- skipped checks are hidden rather than marked `not reviewed` or `[blocked]`.

## Recommended next local step

If more time remains, add only a compact final decision note or update portfolio evidence. Do not connect n8n, Zapier, email, SMS, CRM, accounting, payment, or calendar systems without explicit approval.
