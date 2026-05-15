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
  'package.json',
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
console.log('Local service automation recipes validation passed.');
