// Public material from the December 2026 Notable brief. Customer-level
// figures and staging work are intentionally excluded.
export const notableProfile = {
  company: 'Notable Health',
  title: 'Senior Software Engineer',
  tenure: 'August 2022–present',
  heroLine: 'I build voice and workflow tools for healthcare teams.',
  intro:
    'My team runs the voice and conversations platform. I lead caller identity, telephony and reliability, and I led the development of automated tests for Flow Builder.',
  stats: [
    { value: '~250k', label: 'monthly patient calls on our team’s platform' },
    { value: '5+', label: 'health systems using caller verification' },
    { value: 'Oct 2026', label: 'automated testing released to all Flow Builder users' },
    { value: '237', label: 'failed outbound calls our team retried after a provider outage' },
  ],
};

export const notableSystems = [
  {
    key: 'voice',
    index: '01',
    shortTitle: 'Voice AI',
    status: 'In production',
    title: 'Keeping a patient verified through a transfer',
    summary:
      'A patient verifies their identity with a voice assistant, then asks to speak to someone. I built the handoff so the person who answers can continue the same conversation.',
    nodes: [
      {
        label: 'Connect',
        detail:
          'I wrote the SIP specification that lets a hospital route calls directly from its phone system while preserving caller ID.',
      },
      {
        label: 'Find the record',
        detail:
          'I integrated Epic and Oracle Health through FHIR. Where policy allows, the caller’s number, ZIP code and date of birth narrow the search.',
      },
      {
        label: 'Verify',
        detail:
          'I tied each one-time code to a single patient. Once verified, the call can only access that patient’s record.',
      },
      {
        label: 'Transfer',
        detail:
          'I built a Twilio transfer that passes a token to the receiving contact center. Staff can securely retrieve the verified context and continue the conversation.',
      },
    ],
    conclusion:
      'I migrated every live inbound assistant in stages, checking the workflows that ran after each transfer. When a voice provider went down, I helped coordinate recovery. Our team retried 237 failed outbound calls. I then built fallback routing so incoming calls can still reach staff during an outage.',
    stack: 'Twilio · SIP · FHIR · TypeScript · PostgreSQL',
  },
  {
    key: 'flow-testing',
    index: '02',
    shortTitle: 'Flow Builder',
    status: 'Generally available',
    title: 'Testing a workflow before it contacts a patient',
    summary:
      'A reminder workflow can send texts, place calls and change medical records. I led the development of a way to test all three safely, from the original proposal through the test runner and the interface for reviewing results.',
    nodes: [
      {
        label: 'Generate',
        detail:
          'A language model reads the workflow graph and proposes scenarios, synthetic inputs and assertions for different branches.',
      },
      {
        label: 'Simulate',
        detail:
          'Every block has a safety classification. The type system requires one for each new block. Tests simulate external effects such as phone calls, texts and record changes.',
      },
      {
        label: 'Run',
        detail:
          'Temporal executes the actual workflow, including nested flows. Builders can save a suite and rerun the whole batch after a change.',
      },
      {
        label: 'Check',
        detail:
          'Code compares the execution history with the expected path and values. The same inputs and history always give the same verdict.',
      },
    ],
    conclusion:
      'In a local test on workflows with 40 to 100 blocks, only one of seven attempts produced a complete test plan. I traced the failures to the model spending its output budget on reasoning. After I increased the budget, all five retries succeeded.',
    stack: 'React · TypeScript · Temporal · Python · PostgreSQL',
  },
];

export const notableSupporting = [
  {
    title: 'When calling hours end',
    badge: 'Outbound calls',
    summary:
      'I made queued calls wait for the next permitted window without holding a slot that another call could use. The scheduler rechecks the local time before dialing, including across daylight saving changes.',
    detail:
      'I replayed recorded Temporal histories before each rollout step to check that the change was safe for workflows already in progress.',
  },
  {
    title: 'Reviewing a pull request twice',
    badge: 'Chorus',
    summary:
      'I built a reviewer that asks multiple models to inspect a change independently. A model from a different family checks each finding before an engineer sees it.',
    detail:
      'In my own blind evaluation of 13 pull requests, it surfaced 87% of the human review requests upheld by an independent panel.',
  },
  {
    title: 'Why did a patient get two reminders?',
    badge: 'Agent evaluation',
    summary:
      'I built tools that let a support agent trace a message. Each lookup checks both the staff member’s access and the permissions for that task.',
    detail:
      'I turned de-identified support requests into repeatable tests, including one that checks whether an AI agent can explain a duplicate reminder.',
  },
];
