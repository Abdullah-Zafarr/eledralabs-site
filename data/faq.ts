export interface FAQItem {
  num: string
  question: string
  answer: string
  hidden?: boolean
}

export const faqItems: FAQItem[] = [
  {
    num: '01',
    question: 'How fast can EledraLabs get an automation system live?',
    answer:
      'Targeted workflow automations and CRM hooks go live in 2 to 5 business days. Full custom AI voice agents, RAG chatbots, and multi-system builds launch in 2 to 3 weeks from kickoff—not 6-month agency retainers.',
  },
  {
    num: '02',
    question: 'What happens if the AI cannot answer a question or a customer wants a human?',
    answer:
      'Every agent runs with strict confidence thresholds and instant escalation rules. Voice calls warm-transfer to your staff with a clear summary, chat threads drop into Slack, Zendesk, or your CRM with full transcript context, and every deployment includes a live kill switch.',
  },
  {
    num: '03',
    question: 'Is our customer or patient data safe—and is it used to train public AI models?',
    answer:
      'Never. We enforce zero-data-retention (ZDR) API agreements so your prompts and documents never train external models. Every custom LLM runs inside isolated Docker sandboxes with end-to-end TLS encryption, prompt-injection filters, and optional HIPAA BAA or private AWS/GCP VPC hosting.',
  },
  {
    num: '04',
    question: 'How is pricing structured—do you bill by the hour?',
    answer:
      'No hourly staff augmentation and no padded timesheets. We scope every build into Starter, Growth, or Enterprise tiers against fixed deliverables and measurable milestones—so you know exact scope, timeline, and ROI before you commit.',
  },
  {
    num: '05',
    question: 'What happens after launch—are we stuck maintaining it ourselves?',
    answer:
      'Every system ships with a 90-day post-launch engineering warranty, live latency and error alerts, and fast support. Growth and Enterprise tiers include a direct Slack channel, priority SLA, and continuous tuning as your volume scales.',
  },
  {
    num: '06',
    question: 'What do I actually get from the free 30-minute audit?',
    answer:
      'No 40-slide sales deck. We trace how calls, leads, support tickets, and internal handoffs flow through your business, pinpoint 5 to 7 concrete bottlenecks, estimate recoverable weekly hours, and hand you a scoped build plan you can keep—whether you hire us or not.',
    hidden: true,
  },
  {
    num: '07',
    question: 'How does EledraLabs deliver projects from audit to production?',
    answer:
      'Every build follows four fixed phases: Audit (30-minute diagnostic to map revenue leaks), Blueprint (locked workflows, API contracts, and escalation rules), Launch (zero-downtime rollout with rollback armed), and Scale (expanding capacity across channels without adding headcount).',
    hidden: true,
  },
  {
    num: '08',
    question: 'Will your AI voice agents sound robotic or lag on the phone?',
    answer:
      'No. We build streaming voice agents on LiveKit WebRTC, Twilio SIP trunks, Deepgram speech-to-text, and ElevenLabs voice synthesis. Callers get natural barge-in handling, sub-1.2-second replies, and coverage across 40+ languages.',
    hidden: true,
  },
  {
    num: '09',
    question: 'How do custom RAG chatbots avoid making things up?',
    answer:
      'We index your private PDFs, help docs, URLs, and SQL tables into vector stores like pgvector or Pinecone, orchestrated with LangGraph. Every answer is grounded strictly in your internal sources with citations—if the answer is not in your data, it escalates instead of guessing.',
    hidden: true,
  },
  {
    num: '10',
    question: 'Can you plug into our existing CRM, EHR, helpdesk, or database?',
    answer:
      'Yes. We build native integrations for HubSpot, Salesforce, Pipedrive, Zendesk, Jira, Linear, Slack, Microsoft Teams, Shopify, WooCommerce, Stripe, Google Workspace, EHR calendars, and Postgres, MongoDB, Oracle, or SAP databases—plus custom REST and GraphQL APIs.',
    hidden: true,
  },
  {
    num: '11',
    question: 'How do you keep automated workflows from silently breaking like Zapier chains?',
    answer:
      'Instead of brittle webhook chains, we engineer deterministic event-driven pipelines on Temporal, BullMQ, and Postgres. Every job has exponential retries, dead-letter queues, idempotency keys, and full audit logs—delivering a 99.3% execution success rate.',
    hidden: true,
  },
  {
    num: '12',
    question: 'Are your voice and chat systems HIPAA-ready for clinics and healthcare providers?',
    answer:
      'Yes. For clinics, practices, and healthcare operators, we configure HIPAA-ready pipelines with encrypted media streams, strict role-based access, audit trails, no external PHI storage, and Business Associate Agreement (BAA) compatible infrastructure.',
    hidden: true,
  },
  {
    num: '13',
    question: 'How do real estate teams use EledraLabs to stop losing leads during showings?',
    answer:
      'Our 24/7 voice and SMS agents answer property inquiries in seconds, qualify budget, timeline, and buyer intent, book tours straight onto agent calendars, log every call to your CRM, and text hot prospects straight to your phone.',
    hidden: true,
  },
  {
    num: '14',
    question: 'How do plumbers, HVAC, and local trades use your AI phone agents?',
    answer:
      'Our voice agents answer every job and emergency call on the first ring—including at 2 AM—capture address and urgency, route the job to the right technician, send SMS confirmations, and follow up on open estimates automatically.',
    hidden: true,
  },
  {
    num: '15',
    question: 'How do e-commerce stores deflect support tickets and recover lost carts?',
    answer:
      'We connect custom LLM agents to Shopify, WooCommerce, and shipping carriers so order status, sizing, and return questions resolve instantly across web and email—while multi-channel email, SMS, and WhatsApp flows recover abandoned carts.',
    hidden: true,
  },
  {
    num: '16',
    question: 'What do you automate for hotels and restaurants?',
    answer:
      'Multilingual AI voice and chat agents take table and room bookings 24/7 directly against OpenTable, Resy, or your PMS, answer menu and allergen questions instantly, and draft on-brand replies to Google, Yelp, and OTA reviews in under a minute.',
    hidden: true,
  },
  {
    num: '17',
    question: 'What does IT service automation cover for technical teams?',
    answer:
      'Our IT automation handles Tier-1 ticket triage, password resets, automated runbook execution, alert deduplication, and OpenTelemetry tracing—cutting mean time to recovery by 62% so senior engineers stop getting paged for routine noise.',
    hidden: true,
  },
  {
    num: '18',
    question: 'How do you monitor accuracy, latency, and AI token costs in production?',
    answer:
      'Every live system includes automated evaluation suites, structured output checks, per-tenant latency and token telemetry, and regression tests on real edge-case transcripts—so accuracy stays high and monthly inference costs stay predictable.',
    hidden: true,
  },
]
