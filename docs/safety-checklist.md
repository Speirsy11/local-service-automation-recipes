# Safety Checklist

> Local checklist only. This is not approval to deploy automations, connect tools, contact anyone, or process real customer data.

## Local skeleton checks

- [ ] Every `workflows/*.skeleton.json` file has `connected_tools: []`.
- [ ] Every skeleton has `auto_send: false`.
- [ ] Every skeleton has `human_review_required: true`.
- [ ] Every skeleton uses fictional/sample data only.

## Required before any real workflow later

- [ ] Charlie approved the exact recipe, tool, account, and data boundary.
- [ ] The workflow drafts only; it does not auto-send.
- [ ] Human review is mandatory before customer-facing communication.
- [ ] No credentials, tokens, account IDs, production URLs, or private dashboards are included.
- [ ] Customer data, payment data, schedules, addresses, and job history are excluded unless explicitly approved.
- [ ] The workflow has a clear stop condition and `[blocked]` path.

## Release blockers

Mark `[blocked]` if any are true:

- [ ] Recipe requires live customer data to demonstrate value.
- [ ] Recipe sends messages automatically.
- [ ] Recipe changes CRM, calendar, accounting, payment, pricing, or booking records.
- [ ] Recipe claims guaranteed ROI, compliance, deliverability, or customer response rates.
- [ ] Recipe needs outreach, public posting, deployment, spend, account changes, or private-system inspection.
