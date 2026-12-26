export interface FeatureItem {
  title: string;
  description: string;
}

export interface FeaturePageData {
  path: string;
  tag: string;
  isKoboConnected?: boolean;
  headline: string;
  subhead: string;
  primaryCta: {
    label: string;
    to: string;
  };
  secondaryCta: {
    label: string;
    to: string;
  };
  stepsSection: {
    title: string;
    items: FeatureItem[];
  };
  benefitsSection: {
    title: string;
    items: FeatureItem[];
  };
}

export const FEATURE_PAGES: Record<string, FeaturePageData> = {
  '/employers/post-a-role': {
    path: '/employers/post-a-role',
    tag: 'FOR EMPLOYERS',
    headline: 'Define the role. Let AI handle the first-round screening.',
    subhead:
      'Stop spending weeks manually filtering unverified CVs. Set your requirements once, and Jobs by Pillar configures a domain-specific AI interviewer to vet every applicant before they reach your inbox.',
    primaryCta: {
      label: 'Post an Opening',
      to: '/employers/review-shortlists',
    },
    secondaryCta: {
      label: 'See Sample Scorecard',
      to: '#interview-preview',
    },
    stepsSection: {
      title: 'How it works',
      items: [
        {
          title: 'Set the scope & budget',
          description:
            'Choose the domain track (Engineering, Finance, Operations, or Sales), work arrangement (Remote, Hybrid, or On-site), and compensation in Naira (₦) or USD ($).',
        },
        {
          title: 'Customize the rubric',
          description:
            'Pick the exact skills and real-world scenarios that matter for your team, whether that is FastAPI architecture, IFRS financial reconciliation, or B2B wholesale distribution.',
        },
        {
          title: 'Go live & auto-screen',
          description:
            'As candidates apply, our AI interviewer conducts structured, 15-minute domain interviews tailored to your rubric and their CV.',
        },
      ],
    },
    benefitsSection: {
      title: 'What employers get',
      items: [
        {
          title: 'Zero CV spam',
          description:
            'You only see candidates who completed and passed the domain interview.',
        },
        {
          title: 'Custom local context',
          description:
            'Screening rubrics calibrated for Nigerian and African market realities, tools, and regulations.',
        },
        {
          title: 'Fast turnaround',
          description:
            'Go from posting an opening to reviewing a vetted shortlist in days instead of months.',
        },
      ],
    },
  },
  '/talent/interview-once': {
    path: '/talent/interview-once',
    tag: 'FOR TALENT',
    headline: 'One 15-minute AI interview. Matched to multiple roles.',
    subhead:
      'Prove your expertise once instead of repeating the same generic screening calls for every application. Your verified domain profile works for you across the platform.',
    primaryCta: {
      label: 'Start Your Interview',
      to: '#interview-preview',
    },
    secondaryCta: {
      label: 'Explore Open Roles',
      to: '#domains',
    },
    stepsSection: {
      title: 'How it works',
      items: [
        {
          title: 'Upload your CV & pick your domain',
          description:
            'Select your primary track so the AI interviewer calibrates its questions to your actual background and seniority.',
        },
        {
          title: 'Complete the 15-minute AI interview',
          description:
            'Answer practical, scenario-based questions with natural follow-ups. No trick riddles, just real questions about how you do your work.',
        },
        {
          title: 'Unlock automatic matching',
          description:
            'Once your interview is evaluated, your verified profile becomes discoverable to employers hiring in your domain.',
        },
      ],
    },
    benefitsSection: {
      title: 'Built for real-world conditions',
      items: [
        {
          title: 'Mobile-friendly & audio-first',
          description:
            'Take your interview cleanly from your phone or laptop without needing fiber-optic internet.',
        },
        {
          title: 'Auto-resume on network drops',
          description:
            'If your data fluctuates mid-session, your progress is saved so you can pick up right where you left off.',
        },
        {
          title: 'Fair accent calibration',
          description:
            'Built to understand Nigerian and broader African English accents naturally, judging you on substance and clarity.',
        },
      ],
    },
  },
  '/employers/review-shortlists': {
    path: '/employers/review-shortlists',
    tag: 'FOR EMPLOYERS',
    headline: 'Inspect ranked signal, not 500 PDFs.',
    subhead:
      'Every applicant on your shortlist comes with a structured AI scorecard, searchable transcript, and audio playback so your team only interviews people who can actually do the job.',
    primaryCta: {
      label: 'Explore Vetted Talent',
      to: '#domains',
    },
    secondaryCta: {
      label: 'Post a Role',
      to: '/employers/post-a-role',
    },
    stepsSection: {
      title: 'What is inside every candidate profile',
      items: [
        {
          title: 'Structured Domain Scorecard',
          description:
            'Clear, criteria-by-criteria ratings covering Domain Accuracy, Problem-Solving Depth, and Communication Clarity.',
        },
        {
          title: 'Searchable Transcript & Audio Clips',
          description:
            'Jump straight to the exact moment a candidate explained a technical decision, handled a follow-up probe, or walked through a past project.',
        },
        {
          title: 'Authenticity & Anti-Cheating Checks',
          description:
            'Dynamic, unscripted follow-up questions expose rehearsed or AI-generated answers, ensuring the person on paper is the person you hire.',
        },
      ],
    },
    benefitsSection: {
      title: 'From shortlist to hire',
      items: [
        {
          title: 'Filter by score & availability',
          description:
            'Sort vetted candidates by rubric performance, expected compensation, and start date.',
        },
        {
          title: 'Run your final interview',
          description:
            'Bring your top 3–5 picks straight into a final culture or team fit call.',
        },
        {
          title: 'Hire & onboard',
          description:
            'Extend offers and manage contract or salary payouts directly through Pillar.',
        },
      ],
    },
  },
  '/talent/verified-income': {
    path: '/talent/verified-income',
    tag: 'FOR TALENT • CONNECTED TO KOBO',
    isKoboConnected: true,
    headline: 'Turn your verified work into financial trust.',
    subhead:
      'Traditional banks ignore skilled professionals and contractors without rigid paperwork. When you work and get paid through Jobs by Pillar, your real earnings automatically build your Kobo by Pillar credit profile.',
    primaryCta: {
      label: 'Explore Kobo by Pillar →',
      to: '#kobo-callout',
    },
    secondaryCta: {
      label: 'Find a Role',
      to: '#domains',
    },
    stepsSection: {
      title: 'How the connection works',
      items: [
        {
          title: 'Land a vetted role',
          description:
            'Get hired for full-time or contract work through Jobs by Pillar.',
        },
        {
          title: 'Verify your earnings automatically',
          description:
            'Consistent salary or contract payouts processed through Pillar create a tamper-proof record of your income and employment stability.',
        },
        {
          title: 'Build your Kobo Score',
          description:
            'That verified income data feeds directly into Kobo by Pillar, generating a live credit score (300–850) without endless bank statements or collateral.',
        },
      ],
    },
    benefitsSection: {
      title: 'Why it matters',
      items: [
        {
          title: 'Credit from day one',
          description:
            'Your work history becomes an asset you can actually use.',
        },
        {
          title: 'Partner-funded access',
          description:
            'High Kobo Scores unlock access to straightforward Naira credit through licensed lending partners.',
        },
        {
          title: 'One Pillar identity',
          description:
            'Your career track on Jobs by Pillar and your financial profile on Kobo stay synced under a single account.',
        },
      ],
    },
  },
};
