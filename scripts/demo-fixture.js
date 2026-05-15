#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const skeletons = [
  'workflows/lead-intake-triage.skeleton.json',
  'workflows/quote-follow-up-draft.skeleton.json',
  'workflows/invoice-reminder-draft.skeleton.json',
];

const fictionalInputs = {
  'fictional-lead-intake-triage-draft-only': {
    source: 'fictional web form note',
    summary: 'Harbor Home Services received a fictional request for a small fence repair next week.',
    draftOutput: {
      internalLabel: 'needs quote',
      ownerChecklist: [
        'confirm the fictional repair scope',
        'ask whether photos are available',
        'decide manually whether to prepare a quote',
      ],
    },
  },
  'fictional-quote-follow-up-draft-only': {
    source: 'fictional quote status note',
    summary: 'A fictional patio-cleaning quote has been waiting for review for four days.',
    draftOutput: {
      suggestedSubject: 'Checking whether you had questions about the patio-cleaning quote',
      draftMessage: 'Thanks again for considering Harbor Home Services. If you have any questions about the draft quote, we can review them before you decide.',
    },
  },
  'fictional-invoice-reminder-draft-only': {
    source: 'fictional invoice status note',
    summary: 'A fictional invoice is marked pending in sample notes; no accounting or payment system is accessed.',
    draftOutput: {
      suggestedTone: 'gentle',
      draftReminder: 'Just a friendly reminder that the sample invoice is still marked pending in our fictional notes. Please review before any real message is sent.',
    },
  },
};

function assertSafeSkeleton(rel, skeleton) {
  const failures = [];
  if (!Array.isArray(skeleton.connected_tools) || skeleton.connected_tools.length !== 0) {
    failures.push(`${rel} connected_tools must stay empty`);
  }
  if (skeleton.auto_send !== false) failures.push(`${rel} auto_send must be false`);
  if (skeleton.human_review_required !== true) failures.push(`${rel} must require human review`);
  if (skeleton.status !== 'local_skeleton_only') failures.push(`${rel} must stay local_skeleton_only`);
  return failures;
}

const failures = [];
const demos = [];
for (const rel of skeletons) {
  const skeleton = JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
  failures.push(...assertSafeSkeleton(rel, skeleton));
  const fixture = fictionalInputs[skeleton.name];
  if (!fixture) {
    failures.push(`${rel} is missing a fictional demo fixture`);
    continue;
  }
  demos.push({
    workflow: skeleton.name,
    source: fixture.source,
    fictionalInputSummary: fixture.summary,
    draftOnlyOutput: fixture.draftOutput,
    enforcedStop: 'Stop before contacting anyone, connecting tools, using customer data, or changing records.',
  });
}

if (failures.length) {
  console.error('Demo fixture failed safety checks:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(JSON.stringify({
  status: 'fictional_local_demo_only',
  connectedTools: [],
  autoSend: false,
  humanReviewRequired: true,
  demos,
}, null, 2));
