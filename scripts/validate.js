#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const requiredFiles = [
  'README.md',
  'samples/fictional-service-business.md',
  'recipes/lead-intake-triage.md',
  'recipes/quote-follow-up-draft.md',
  'recipes/invoice-reminder-draft.md',
  'docs/safety-checklist.md',
  'docs/review-packet.md',
  'docs/review-worksheet.md',
  'docs/offer-snapshot.md',
  'docs/public-safe-redaction-check.md',
  'workflows/lead-intake-triage.skeleton.json',
  'workflows/quote-follow-up-draft.skeleton.json',
  'workflows/invoice-reminder-draft.skeleton.json',
  'package.json',
  'scripts/demo-fixture.js',
];
const requiredPhrases = [
  'local starter artifact only',
  'fictional/sample data only',
  'draft-only',
  'human review',
  'Do not connect email, SMS, CRM, calendar, accounting, payment',
  'Harbor Home Services',
  'Lead Intake Triage',
  'Quote Follow-Up Draft',
  'Invoice Reminder Draft',
  'Safety Checklist',
  'Local Review Worksheet',
  'Scorecard',
  'Exact-one next step draft',
  'Offer Snapshot',
  'Candidate buyer pain',
  'Fit signals',
  'Option E — one fictional/local recipe trial only',
  'Public-Safe Redaction Check',
  'Must remain fictional',
  'Stop condition',
  'local_skeleton_only',
  'connected_tools',
  'auto_send',
  'demo:fixture',
  'fictional_local_demo_only',
  'Release blockers',
  '[blocked]',
  'not reviewed',
  'No tools connected',
  'No customer data processed',
];
let corpus = '';
const failures = [];
for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    failures.push(`Missing required file: ${rel}`);
    continue;
  }
  corpus += '\n' + fs.readFileSync(full, 'utf8');
}
for (const phrase of requiredPhrases) {
  if (!corpus.includes(phrase)) failures.push(`Missing required phrase: ${phrase}`);
}
if (failures.length) {
  console.error('Validation failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

const workflowFiles = requiredFiles.filter((rel) => rel.startsWith('workflows/'));
for (const rel of workflowFiles) {
  const json = JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
  if (!Array.isArray(json.connected_tools) || json.connected_tools.length !== 0) {
    failures.push(`${rel} must have empty connected_tools`);
  }
  if (json.auto_send !== false) failures.push(`${rel} must set auto_send to false`);
  if (json.human_review_required !== true) failures.push(`${rel} must require human review`);
}
if (failures.length) {
  console.error('Validation failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log('Local service automation recipes validation passed.');
