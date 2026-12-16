export interface FAQItem {
  num: string
  question: string
  answer: string
  hidden?: boolean
}

export const faqItems: FAQItem[] = [
  {
    num: '01',
    question: 'What frameworks and architecture does EledraLabs utilize for web engineering?',
    answer:
      'We design bespoke client-side web platforms and modular architectures using raw vanilla assets, high-performance edge execution pipelines, and zero-compile dynamic loading to ensure sub-millisecond initial content paints and absolute resilience under high operational traffic.',
  },
  {
    num: '02',
    question: "How do EledraLabs' custom AI voice agents operate over telephony nodes?",
    answer:
      'Our AI Voice Agents are deployed on highly resilient communication platforms coupled with sub-100ms ultra-low latency text-to-speech models and advanced call routing trees to perform telephony diagnostics, appointment bookings, and hot-triage call forwarding.',
  },
  {
    num: '03',
    question: 'What proprietary security standards are implemented for custom LLM deployments?',
    answer:
      'Every custom LLM chatbot we engineer is isolated within its own dedicated sandbox running inside strict Docker containers. We implement end-to-end TLS encryption, stateful evaluation layers, and rigorous prompt injection filters to prevent any data leaks or context escape.',
  },
  {
    num: '04',
    question: 'How do you optimize GPU compute costs for large-scale training and inference?',
    answer:
      'We utilize distributed orchestration templates and liquid spot reservation algorithms to automatically scale up container resources when compute rates drop, and selectively offload non-critical workloads to secondary clusters, reducing raw infrastructure expenditures by up to 45%.',
  },
  {
    num: '05',
    question: 'How long does it take to integrate EledraLabs automations into an existing stack?',
    answer:
      'Minor pipeline customisation and server hooks take between 2 to 5 business days. Enterprise-grade database synchronisation, fully custom LLM training integrations, and automated telecommunication routing models typically take 2 to 3 weeks from kickoff to deployment.',
  },
  {
    num: '06',
    question: 'Can EledraLabs agents interface with proprietary enterprise databases?',
    answer:
      'Yes, we write tailored interface layers and connection wrappers for Postgres, MongoDB, Oracle, and SAP databases. All queries are executed through parameterized schema interfaces with multi-region backup systems and real-time observability logs.',
    hidden: true,
  },
  {
    num: '07',
    question: 'What is the operational maintenance policy after project delivery?',
    answer:
      'Every bespoke architecture is backed by our standard 90-day comprehensive engineering warranty. We provide dedicated systems health dashboards, real-time error telemetry alerts, and prompt support responses to guarantee seamless operations.',
    hidden: true,
  },
  {
    num: '08',
    question: 'Do you support reinforcement learning workflow setups?',
    answer:
      'Absolutely. We specialize in designing high-throughput RLHF (Reinforcement Learning from Human Feedback) loop nodes, reward model parameterization pipelines, and parallel rollout tracking systems using dedicated Slurm and Kubernetes compute environments.',
    hidden: true,
  },
  {
    num: '09',
    question: 'How does client-side dynamic loading compare to traditional frameworks?',
    answer:
      'By bypassing heavy precompilation stacks and loading lightweight modular HTML partitions asynchronously, we eliminate the runtime drag associated with massive JavaScript bundles, resulting in near-perfect Lighthouse scores and superior crawlability.',
    hidden: true,
  },
  {
    num: '10',
    question: 'Can we migrate existing legacy workflows to your automated platform?',
    answer:
      'Yes. We analyze your current manual workflows, document the logic gates and data flows, and build robust API adapters or custom scripts to execute those tasks in the background with zero manual intervention or downtime.',
    hidden: true,
  },
  {
    num: '11',
    question: 'What telephony and speech stack powers your sub-second AI voice agents?',
    answer:
      'We build streaming voice AI agents on LiveKit WebRTC, Twilio SIP trunks, Deepgram speech-to-text, and ElevenLabs text-to-speech. This pipeline achieves sub-1.2-second conversational turn latency, supports barge-in interruption handling, and operates across more than 40 languages.',
    hidden: true,
  },
  {
    num: '12',
    question: 'Are EledraLabs voice AI and chatbot systems HIPAA-ready for healthcare clinics?',
    answer:
      'Yes. For healthcare providers, clinics, and dental practices, we configure HIPAA-ready handling with encrypted media streams, strict access controls, audit logging, and Business Associate Agreement (BAA) compatible providers for patient intake, appointment scheduling, and triage routing.',
    hidden: true,
  },
  {
    num: '13',
    question: 'How do your custom RAG chatbots index private documents, PDFs, and databases?',
    answer:
      'Our Retrieval-Augmented Generation (RAG) chatbots ingest PDFs, help centers, URLs, and SQL tables into vector stores such as pgvector and Pinecone. Orchestrated with LangGraph, each response cites grounded internal sources rather than guessing from public model weights.',
    hidden: true,
  },
  {
    num: '14',
    question: 'Can AI chatbots and voice receptionists escalate complex cases to human staff?',
    answer:
      'Yes. Every conversational agent includes deterministic confidence thresholds and intent triggers for live human handoff. Voice calls warm-transfer with a spoken or written summary, while chat threads pass full transcript context into Slack, Zendesk, or your CRM.',
    hidden: true,
  },
  {
    num: '15',
    question: 'How do you guarantee reliability in automated business workflows?',
    answer:
      'Instead of brittle webhook chains, we engineer deterministic event-driven workflows on Temporal, BullMQ, and Postgres. Every job includes automatic exponential retries, dead-letter queues, idempotency keys, and full execution audit trails.',
    hidden: true,
  },
  {
    num: '16',
    question: 'What does EledraLabs IT service automation cover for operations teams?',
    answer:
      'Our IT service automation handles Tier-1 ticket deflection, automated runbook execution, alert deduplication, and infrastructure remediation. We instrument every pipeline with OpenTelemetry traces and metrics so engineering teams spot anomalies before they cause outages.',
    hidden: true,
  },
  {
    num: '17',
    question: 'How do real estate teams use EledraLabs AI voice and lead qualification agents?',
    answer:
      'Real estate brokerages and property managers deploy our 24/7 AI voice receptionists and SMS/web agents to qualify inbound buyer and renter leads, answer listing questions, sync prospect records to CRMs, and book property tours directly onto agent calendars.',
    hidden: true,
  },
  {
    num: '18',
    question: 'Do you build AI receptionists for local trades, HVAC, plumbing, and home services?',
    answer:
      'Yes. Local trades and field-service businesses use our AI phone agents to answer every after-hours or overflow call, capture job urgency and service addresses, dispatch emergency technicians, and trigger instant missed-call text-back sequences.',
    hidden: true,
  },
  {
    num: '19',
    question: 'How can e-commerce and retail brands automate support with EledraLabs?',
    answer:
      'We connect custom LLM support agents to Shopify, WooCommerce, shipping carriers, and helpdesks so customers get instant answers on order tracking, returns, exchanges, and product sizing without waiting in a support queue.',
    hidden: true,
  },
  {
    num: '20',
    question: 'What AI automation solutions do you offer for hospitality and restaurants?',
    answer:
      'Hotels, resorts, and multi-location restaurants use our multilingual AI voice concierge to handle room bookings, table reservations, menu or amenity questions, and PMS/POS updates around the clock without adding front-desk headcount.',
    hidden: true,
  },
  {
    num: '21',
    question: 'How does EledraLabs structure pricing and project scoping?',
    answer:
      'We scope engagements into three outcome-focused tiers—Starter, Growth, and Enterprise—based on system complexity, integration count, and throughput requirements. Unlike hourly staff augmentation, every build ships against fixed deliverables and measurable operational milestones.',
    hidden: true,
  },
  {
    num: '22',
    question: 'What is the EledraLabs four-phase delivery model from audit to production?',
    answer:
      'Every project follows four phases: Consult (a 30-minute operational audit to map bottlenecks), Design (system architecture, data contracts, and latency targets), Deploy (production rollout with observability and guardrails), and Scale (continuous tuning and expansion).',
    hidden: true,
  },
  {
    num: '23',
    question: 'Does EledraLabs support zero-data-retention LLMs and private VPC deployments?',
    answer:
      'Yes. We configure zero-data-retention (ZDR) API agreements so your prompts and documents are never used to train external foundation models, and we can deploy open-weight LLMs and vector databases inside your private AWS, GCP, or on-premise VPC.',
    hidden: true,
  },
  {
    num: '24',
    question: 'Which CRMs, helpdesks, and SaaS tools can EledraLabs integrate with?',
    answer:
      'We build production integrations for HubSpot, Salesforce, Pipedrive, Zendesk, Jira, Linear, Slack, Microsoft Teams, Stripe, Google Workspace, and custom REST or GraphQL APIs with signed webhook verification.',
    hidden: true,
  },
  {
    num: '25',
    question: 'How do you monitor hallucination rates, latency, and token costs in production?',
    answer:
      'Every deployed AI system includes automated evaluation suites, structured output validation, per-tenant token and latency telemetry, and regression testing on real edge-case transcripts to keep accuracy high and inference costs predictable.',
    hidden: true,
  },
]
