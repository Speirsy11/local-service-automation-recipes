# Local Review Worksheet

> Local review worksheet only. This is not approval to publish, push, contact anyone, connect tools, deploy anything, spend money, inspect private systems, process customer data, change accounts/credentials, create payment flows, or create a paid offer.

Use this worksheet to decide whether the recipe pack is ready for one later approval-gated next step. Do not perform that step here.

## Review metadata

- Reviewer:
- Date:
- Repo clean: yes / no
- `npm run check`: pass / fail / not run
- `npm run demo:fixture --silent`: pass / fail / not run
- Sensitive-pattern grep reviewed: yes / no
- Proposed later path: none / private backup / public-safe prep / fictional-local recipe trial / other

## Scorecard

Score each area 0, 1, or 2.

| Area | Score | Evidence |
| --- | ---: | --- |
| Clear fictional data boundary | | `samples/fictional-service-business.md`, recipe inputs |
| Draft-only outputs | | recipes, workflow skeletons, demo fixture |
| Human review gates | | `docs/safety-checklist.md`, skeleton flags |
| No connected tools | | `workflows/*.skeleton.json`, demo fixture |
| Packaging clarity | | README, offer snapshot, review packet |
| Public-safe readiness | | `docs/public-safe-redaction-check.md` |
| Portfolio fit | | portfolio Option E / comparison evidence |

## Interpretation

- **11-14:** ready to ask Charlie for exactly one later approval-gated next step.
- **7-10:** locally useful, but improve packaging or evidence first.
- **0-6:** park for now.

Any blocker below overrides the score.

## Blockers

Mark `[blocked]` if any are true:

- [ ] A useful demo needs real customer data, private dashboards, credentials, or live tool access.
- [ ] A recipe implies auto-send, auto-booking, auto-updating records, payment collection, price changes, or customer commitments.
- [ ] The next step combines multiple actions such as public prep plus outreach or tool connection.
- [ ] Local checks fail, repo is dirty, or sensitive-pattern grep contains unexpected real values.
- [ ] The package implies guaranteed ROI, compliance, legal suitability, deliverability, revenue, or payment collection.

## Exact-one next step draft

Draft only. Do not act.

- Chosen path: none / Option A private backup / Option B public-safe prep / Option E fictional-local recipe trial
- Exact requested action:
- Exact local path:
- Approved commands, if any:
- Fictional/sample data boundary:
- Explicit non-goals:
- Rollback/cleanup:
- Stop condition:

## Current recommendation

Keep `local-service-automation-recipes` local/private. If Charlie later wants to move it forward, the best matching portfolio path is Option E: one fictional/local recipe trial only. Stop before any real tool connection, customer data, outreach, public release, paid offer, deployment, spend, credential/account change, private-system inspection, or payment flow.
