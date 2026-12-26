import { type DomainTrack } from './mockRoles';

export type CandidateStatus = 'New' | 'Shortlisted' | 'Rejected';

export interface TranscriptSnippet {
  timestamp: string;
  speaker: 'AI' | 'Candidate';
  text: string;
}

export interface CandidateWorkHistory {
  role: string;
  company: string;
  period: string;
  summary: string;
}

export interface VettedCandidate {
  id: string;
  roleId: string;
  name: string;
  headline: string;
  location: string;
  domain: DomainTrack;
  overallScore: number;
  scores: {
    workEthic: number;
    domainScenarios: number;
    practicalExecution: number;
  };
  authenticity: {
    status: 'High' | 'Review Recommended';
    tabSwitches: number;
    avgLatencySec: number;
    note: string;
  };
  practicalSummary: string;
  practicalOutputPreview: string;
  transcriptExcerpt: TranscriptSnippet[];
  skills: string[];
  workHistory: CandidateWorkHistory[];
  expectedRate: string;
  availability: string;
  status: CandidateStatus;
}

export const MOCK_CANDIDATES: VettedCandidate[] = [
  {
    id: 'cand_1',
    roleId: 'senior-frontend-engineer',
    name: 'Tunde Bakare',
    headline: 'Senior Frontend Engineer • React, TypeScript & Payment Systems',
    location: 'Abuja, Nigeria',
    domain: 'Software & Engineering',
    overallScore: 92,
    scores: {
      workEthic: 94,
      domainScenarios: 90,
      practicalExecution: 92,
    },
    authenticity: {
      status: 'High',
      tabSwitches: 0,
      avgLatencySec: 1.8,
      note: 'Natural cadence, strong unscripted follow-ups.',
    },
    practicalSummary:
      'Passed 5/5 hidden test cases; handled empty-array and duplicate payout edge cases cleanly.',
    practicalOutputPreview: `def reconcile_payouts(ledger_rows, settlement_rows):
    settled_totals = {}
    for row in settlement_rows:
        tx = row["tx_id"]
        settled_totals[tx] = settled_totals.get(tx, 0) + row["amount"]

    return sorted({
        entry["tx_id"]
        for entry in ledger_rows
        if settled_totals.get(entry["tx_id"]) != entry["amount"]
    })`,
    transcriptExcerpt: [
      {
        timestamp: '02:14',
        speaker: 'AI',
        text: 'Tell me about a time a production release regressed under your watch.',
      },
      {
        timestamp: '02:21',
        speaker: 'Candidate',
        text: 'During a checkout release, a currency rounding bug affected NGN settlements. I rolled back within 6 minutes, wrote a regression test, and notified affected merchants.',
      },
      {
        timestamp: '11:45',
        speaker: 'AI',
        text: 'How do you keep a merchant dashboard responsive on 3G mobile connections?',
      },
      {
        timestamp: '11:51',
        speaker: 'Candidate',
        text: 'We paginate ledger tables server-side, memoize heavy formatters, and cache recent settlement summaries locally.',
      },
    ],
    skills: ['React', 'TypeScript', 'Next.js', 'State Machines', 'Performance'],
    workHistory: [
      {
        role: 'Senior Frontend Engineer',
        company: 'PayWave Africa',
        period: '2022 – Present',
        summary: 'Architected merchant settlement dashboards processing ₦4B+ monthly.',
      },
      {
        role: 'Frontend Engineer',
        company: 'Abuja Civic Tech',
        period: '2019 – 2022',
        summary: 'Built accessible public-sector portals optimized for low-bandwidth networks.',
      },
    ],
    expectedRate: '₦1,500,000 / mo',
    availability: 'Immediate',
    status: 'Shortlisted',
  },
  {
    id: 'cand_2',
    roleId: 'financial-controller-ifrs',
    name: 'Amaka Nwosu',
    headline: 'Chartered Accountant (ICAN) • IFRS, Treasury & Statutory Tax',
    location: 'Lagos, Nigeria',
    domain: 'Finance & Accounting',
    overallScore: 87,
    scores: {
      workEthic: 90,
      domainScenarios: 85,
      practicalExecution: 86,
    },
    authenticity: {
      status: 'High',
      tabSwitches: 0,
      avgLatencySec: 2.1,
      note: 'Clear domain reasoning on FIRS VAT/WHT treatment.',
    },
    practicalSummary:
      'Spotted 5/5 planted ledger errors including duplicate INV-4092 and incorrect 7.5% VAT calculation.',
    practicalOutputPreview: `FLAGGED: INV-4092 (KwikRoute Fleet) — Duplicate posting of ₦205,000 net payable.
FLAGGED: INV-4093 (Zuri Office Supplies) — VAT recorded as ₦12,000; 7.5% of ₦100,000 is ₦7,500.
FLAGGED: INV-4095 (Abuja Cloud Hosting) — Net payable should be ₦307,500, not ₦280,000.`,
    transcriptExcerpt: [
      {
        timestamp: '04:12',
        speaker: 'AI',
        text: 'How do you handle pressure to close the books when a bank reconciliation has an unexplained variance?',
      },
      {
        timestamp: '04:19',
        speaker: 'Candidate',
        text: 'I never force-balance a close. I isolate the variance into a suspense schedule, trace NIBSS settlement logs, and brief the CFO before sign-off.',
      },
      {
        timestamp: '14:08',
        speaker: 'AI',
        text: 'Walk me through your WHT remittance workflow for Nigerian corporate vendors.',
      },
      {
        timestamp: '14:15',
        speaker: 'Candidate',
        text: 'We classify vendor type at onboarding, apply 5% or 10% at invoice booking, and remit before the 21st of the following month.',
      },
    ],
    skills: ['IFRS', 'ICAN', 'VAT & WHT', 'Multi-Currency Close', 'Audit'],
    workHistory: [
      {
        role: 'Senior Finance Manager',
        company: 'Crestline Retail Group',
        period: '2021 – Present',
        summary: 'Managed 3-entity monthly close and external Big-4 audit readiness.',
      },
    ],
    expectedRate: '₦1,300,000 / mo',
    availability: '2 weeks notice',
    status: 'New',
  },
  {
    id: 'cand_3',
    roleId: 'senior-frontend-engineer',
    name: 'Ibrahim Musa',
    headline: 'Full-Stack TypeScript Engineer • React & Node.js',
    location: 'Lagos, Nigeria',
    domain: 'Software & Engineering',
    overallScore: 79,
    scores: {
      workEthic: 82,
      domainScenarios: 78,
      practicalExecution: 77,
    },
    authenticity: {
      status: 'High',
      tabSwitches: 1,
      avgLatencySec: 2.4,
      note: 'Consistent answers; minor hesitation on database isolation levels.',
    },
    practicalSummary:
      'Passed 4/5 test cases; missed duplicate settlement aggregation when amounts differed.',
    practicalOutputPreview: `def reconcile_payouts(ledger_rows, settlement_rows):
    settled = {r["tx_id"]: r["amount"] for r in settlement_rows}
    return sorted([e["tx_id"] for e in ledger_rows if settled.get(e["tx_id"]) != e["amount"]])`,
    transcriptExcerpt: [
      {
        timestamp: '03:40',
        speaker: 'AI',
        text: 'What trade-offs do you evaluate when choosing client-side vs server-side table filtering?',
      },
      {
        timestamp: '03:46',
        speaker: 'Candidate',
        text: 'For anything over 500 rows or sensitive financial data, I push filtering and pagination to the API.',
      },
    ],
    skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    workHistory: [
      {
        role: 'Frontend Developer',
        company: 'SwiftPay Technologies',
        period: '2021 – Present',
        summary: 'Maintained merchant onboarding and payout reporting modules.',
      },
    ],
    expectedRate: '₦1,200,000 / mo',
    availability: '1 month notice',
    status: 'New',
  },
  {
    id: 'cand_4',
    roleId: 'senior-frontend-engineer',
    name: 'Kemi Adeyemi',
    headline: 'Software Developer • JavaScript & UI Engineering',
    location: 'Ibadan, Nigeria',
    domain: 'Software & Engineering',
    overallScore: 64,
    scores: {
      workEthic: 75,
      domainScenarios: 60,
      practicalExecution: 58,
    },
    authenticity: {
      status: 'Review Recommended',
      tabSwitches: 4,
      avgLatencySec: 5.9,
      note: '4 tab switches during Stage 2 and delayed responses on unscripted follow-ups.',
    },
    practicalSummary:
      'Passed 2/5 test cases; incomplete handling of missing payout records.',
    practicalOutputPreview: `def reconcile_payouts(ledger_rows, settlement_rows):
    # Partial implementation submitted
    return []`,
    transcriptExcerpt: [
      {
        timestamp: '06:10',
        speaker: 'AI',
        text: 'Can you explain why your solution returned an empty list on missing payouts?',
      },
      {
        timestamp: '06:18',
        speaker: 'Candidate',
        text: 'I ran out of time before adding the missing key check in the second loop.',
      },
    ],
    skills: ['JavaScript', 'React', 'CSS'],
    workHistory: [
      {
        role: 'Junior Frontend Engineer',
        company: 'Oyo Digital Works',
        period: '2023 – Present',
        summary: 'Built landing pages and internal admin forms.',
      },
    ],
    expectedRate: '₦850,000 / mo',
    availability: 'Immediate',
    status: 'Rejected',
  },
];
