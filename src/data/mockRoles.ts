export type DomainTrack =
  | 'Software & Engineering'
  | 'Finance & Accounting'
  | 'Operations & Supply Chain'
  | 'Sales, Product & Growth';

export type WorkType = 'Remote' | 'Hybrid' | 'On-site';

export type VettingFormat =
  | 'LAPTOP + VIDEO + LIVE CODING'
  | 'AUDIO-FIRST + PRACTICAL WORKSPACE';

export interface RoleListing {
  id: string;
  title: string;
  company: string;
  domain: DomainTrack;
  domainSlug: 'software' | 'finance' | 'operations' | 'growth';
  location: string;
  workType: WorkType;
  compensation: string;
  vettingFormat: VettingFormat;
  practicalTestName: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  rubricFocus: string[];
}

export const DOMAIN_OPTIONS: Array<'All' | DomainTrack> = [
  'All',
  'Software & Engineering',
  'Finance & Accounting',
  'Operations & Supply Chain',
  'Sales, Product & Growth',
];

export const WORK_TYPE_OPTIONS: Array<'All' | WorkType> = [
  'All',
  'Remote',
  'Hybrid',
  'On-site',
];

export const MOCK_ROLES: RoleListing[] = [
  {
    id: 'senior-frontend-engineer',
    title: 'Senior Frontend Engineer (React / TypeScript)',
    company: 'Kora Labs Africa',
    domain: 'Software & Engineering',
    domainSlug: 'software',
    location: 'Abuja / Remote',
    workType: 'Remote',
    compensation: '₦1,200,000 – ₦1,800,000 / mo',
    vettingFormat: 'LAPTOP + VIDEO + LIVE CODING',
    practicalTestName: '20m Live Coding & Debugging Sandbox',
    summary:
      'Lead frontend architecture for merchant settlement dashboards and multi-currency checkout flows built for Nigerian and pan-African businesses.',
    responsibilities: [
      'Architect accessible, low-latency React and TypeScript interfaces for high-volume payment workflows.',
      'Optimize bundle performance and offline resilience for users on variable mobile networks.',
      'Collaborate directly with backend and product leads to ship reliable, well-tested releases.',
    ],
    requirements: [
      '4+ years building production web applications with React and TypeScript.',
      'Strong command of state management, REST/GraphQL APIs, and browser performance profiling.',
      'Proven experience debugging real-world production UI issues.',
    ],
    rubricFocus: ['Code Execution', 'System Scenarios', 'Live Walkthrough'],
  },
  {
    id: 'backend-platform-engineer',
    title: 'Backend Platform Engineer (Python / FastAPI)',
    company: 'NairaFlow Systems',
    domain: 'Software & Engineering',
    domainSlug: 'software',
    location: 'Lagos',
    workType: 'Hybrid',
    compensation: '$2,500 – $3,500 / mo',
    vettingFormat: 'LAPTOP + VIDEO + LIVE CODING',
    practicalTestName: '20m Live Coding & Debugging Sandbox',
    summary:
      'Build idempotent ledger APIs, webhook pipelines, and settlement reconciliation services powering B2B treasury operations across West Africa.',
    responsibilities: [
      'Design fault-tolerant FastAPI services backed by PostgreSQL and Redis.',
      'Implement strict idempotency, retry policies, and audit trails for financial transactions.',
      'Diagnose and resolve database bottlenecks and concurrency race conditions.',
    ],
    requirements: [
      '3+ years building production Python backend systems with PostgreSQL.',
      'Hands-on experience with transaction isolation, queues, and API security.',
      'Clear verbal communication when explaining architectural trade-offs.',
    ],
    rubricFocus: ['Code Execution', 'System Scenarios', 'Live Walkthrough'],
  },
  {
    id: 'financial-controller-ifrs',
    title: 'Financial Controller (IFRS & Tax)',
    company: 'Zuri Commerce Group',
    domain: 'Finance & Accounting',
    domainSlug: 'finance',
    location: 'Lagos',
    workType: 'On-site',
    compensation: '₦1,100,000 – ₦1,500,000 / mo',
    vettingFormat: 'AUDIO-FIRST + PRACTICAL WORKSPACE',
    practicalTestName: '20m Ledger & Reconciliation Audit',
    summary:
      'Own month-end close, multi-entity IFRS reporting, and Nigerian statutory tax compliance (VAT, WHT, FIRS filings) for a fast-scaling retail distribution group.',
    responsibilities: [
      'Lead monthly and annual financial close in full compliance with IFRS standards.',
      'Oversee VAT, WHT, and PAYE filings while maintaining audit-ready documentation.',
      'Spot and resolve ledger discrepancies, duplicate entries, and bank reconciliation gaps.',
    ],
    requirements: [
      'ICAN or ACCA qualification with 5+ years in corporate finance or audit.',
      'Deep familiarity with Nigerian tax regulations and multi-currency accounting.',
      'High accuracy under tight reporting deadlines.',
    ],
    rubricFocus: ['Error Detection', 'IFRS / Local Tax', 'Work Ethic'],
  },
  {
    id: 'treasury-reconciliation-analyst',
    title: 'Treasury & Reconciliation Analyst',
    company: 'VertoPay Africa',
    domain: 'Finance & Accounting',
    domainSlug: 'finance',
    location: 'Remote (Nigeria)',
    workType: 'Remote',
    compensation: '₦750,000 – ₦1,050,000 / mo',
    vettingFormat: 'AUDIO-FIRST + PRACTICAL WORKSPACE',
    practicalTestName: '20m Ledger & Reconciliation Audit',
    summary:
      'Manage daily settlement reconciliations across commercial banks, NIBSS rails, and mobile money partners while flagging settlement exceptions early.',
    responsibilities: [
      'Reconcile high-volume daily inflow and payout statements across partner banks.',
      'Investigate failed transfers, chargebacks, and duplicate ledger postings.',
      'Prepare daily liquidity and FX exposure summaries for finance leadership.',
    ],
    requirements: [
      '2+ years in fintech treasury, payments operations, or audit.',
      'Strong spreadsheet and structured reconciliation skills.',
      'Sharp attention to detail and disciplined exception tracking.',
    ],
    rubricFocus: ['Error Detection', 'IFRS / Local Tax', 'Work Ethic'],
  },
  {
    id: 'supply-chain-dispatch-lead',
    title: 'Supply Chain & Dispatch Operations Lead',
    company: 'KwikRoute Logistics',
    domain: 'Operations & Supply Chain',
    domainSlug: 'operations',
    location: 'Abuja',
    workType: 'On-site',
    compensation: '₦800,000 – ₦1,150,000 / mo',
    vettingFormat: 'AUDIO-FIRST + PRACTICAL WORKSPACE',
    practicalTestName: '20m Dispatch & Inventory Triage',
    summary:
      'Direct regional hub inventory, fleet routing, and vendor SLA enforcement for same-day FMCG and pharmacy deliveries across Abuja and Northern corridors.',
    responsibilities: [
      'Coordinate daily dispatch schedules and reallocate stock across hubs during demand spikes.',
      'Manage third-party fleet partners and enforce strict on-time delivery SLAs.',
      'Resolve supplier delays, vehicle breakdowns, and cold-chain exceptions in real time.',
    ],
    requirements: [
      '3+ years leading last-mile logistics, warehouse, or distribution operations.',
      'Track record of managing riders, drivers, and vendor contracts under tight SLAs.',
      'Calm, structured decision-making during operational disruptions.',
    ],
    rubricFocus: ['Constraint Logic', 'Crisis Triage', 'Communication'],
  },
  {
    id: 'b2b-enterprise-sales-lead',
    title: 'B2B Enterprise Sales Lead',
    company: 'Pillar Buy Enterprise',
    domain: 'Sales, Product & Growth',
    domainSlug: 'growth',
    location: 'Pan-Africa',
    workType: 'Remote',
    compensation: '$2,200 – $3,200 / mo',
    vettingFormat: 'AUDIO-FIRST + PRACTICAL WORKSPACE',
    practicalTestName: '20m Pipeline & Funnel Audit',
    summary:
      'Drive enterprise B2B procurement adoption across West and East Africa by diagnosing buyer bottlenecks, structuring commercial proposals, and closing multi-year accounts.',
    responsibilities: [
      'Own full-cycle enterprise sales from outbound discovery through contract close.',
      'Audit pipeline conversion leaks and refine qualification playbooks with growth ops.',
      'Handle procurement, pricing, and compliance objections from C-level stakeholders.',
    ],
    requirements: [
      '4+ years closing B2B SaaS, fintech, or enterprise supply contracts in Africa.',
      'Structured pipeline discipline and clear consultative discovery skills.',
      'Proven ability to navigate multi-stakeholder commercial negotiations.',
    ],
    rubricFocus: ['Funnel Diagnosis', 'Objection Handling', 'Execution Clarity'],
  },
];
