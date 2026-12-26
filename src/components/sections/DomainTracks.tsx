import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TiltCard } from '../ui/TiltCard';

interface Criterion {
  name: string;
  barWidthClass: string;
}

interface DomainTrack {
  id: string;
  title: string;
  panelSummary: string;
  formatTag: string;
  rubricTitle: string;
  description: string;
  practicalTest: string;
  criteria: Criterion[];
  panelClass: string;
  panelMutedClass: string;
  barClass: string;
}

const DOMAIN_TRACKS: DomainTrack[] = [
  {
    id: 'software',
    title: 'Software & Engineering',
    panelSummary: 'Production architecture, debugging, and systems reliability.',
    formatTag: 'LAPTOP + VIDEO REQUIRED',
    rubricTitle: 'Core Engineering Track',
    description:
      'Backend, full-stack, and infrastructure builders vetted on architecture, concurrency, and real incident debugging.',
    practicalTest: '20m Live Coding Sandbox',
    criteria: [
      { name: 'Code Execution', barWidthClass: 'w-11/12' },
      { name: 'System Scenarios', barWidthClass: 'w-5/6' },
      { name: 'Edge-Case Handling', barWidthClass: 'w-4/5' },
      { name: 'Live Walkthrough', barWidthClass: 'w-5/6' },
    ],
    panelClass: 'bg-[#0F0F0F] text-white',
    panelMutedClass: 'text-white/70',
    barClass: 'bg-[#0F0F0F]',
  },
  {
    id: 'finance',
    title: 'Finance & Accounting',
    panelSummary: 'Multi-currency ledgers, treasury, and audit-ready reporting.',
    formatTag: 'AUDIO-FIRST • WORKSPACE',
    rubricTitle: 'Financial Controls Track',
    description:
      'Controllers, treasury analysts, and chartered accountants tested on IFRS reporting, tax compliance, and reconciliation.',
    practicalTest: '20m Ledger & Tax Audit',
    criteria: [
      { name: 'Error Detection', barWidthClass: 'w-11/12' },
      { name: 'IFRS & Local Tax', barWidthClass: 'w-5/6' },
      { name: 'Reconciliation Rigor', barWidthClass: 'w-11/12' },
      { name: 'Work Ethic', barWidthClass: 'w-4/5' },
    ],
    panelClass: 'bg-[#046C43] text-white',
    panelMutedClass: 'text-white/80',
    barClass: 'bg-[#046C43]',
  },
  {
    id: 'operations',
    title: 'Operations & Supply Chain',
    panelSummary: 'Last-mile logistics, inventory flow, and vendor execution.',
    formatTag: 'AUDIO-FIRST • WORKSPACE',
    rubricTitle: 'Field & Logistics Track',
    description:
      'Logistics leads, procurement specialists, and field ops managers evaluated on execution under real-world constraints.',
    practicalTest: '20m Dispatch & Inventory Triage',
    criteria: [
      { name: 'Constraint Logic', barWidthClass: 'w-5/6' },
      { name: 'Crisis Triage', barWidthClass: 'w-11/12' },
      { name: 'Vendor SLA Control', barWidthClass: 'w-4/5' },
      { name: 'Communication', barWidthClass: 'w-5/6' },
    ],
    panelClass: 'bg-[#2563EB] text-white',
    panelMutedClass: 'text-white/80',
    barClass: 'bg-[#2563EB]',
  },
  {
    id: 'growth',
    title: 'Sales, Product & Growth',
    panelSummary: 'B2B discovery, product strategy, and revenue execution.',
    formatTag: 'AUDIO-FIRST • WORKSPACE',
    rubricTitle: 'Commercial & Product Track',
    description:
      'Enterprise account executives, product managers, and growth operators assessed on discovery rigor and pipeline execution.',
    practicalTest: '20m Pipeline & Funnel Audit',
    criteria: [
      { name: 'Funnel Diagnosis', barWidthClass: 'w-11/12' },
      { name: 'Objection Handling', barWidthClass: 'w-5/6' },
      { name: 'Product Sense', barWidthClass: 'w-4/5' },
      { name: 'Execution Clarity', barWidthClass: 'w-5/6' },
    ],
    panelClass: 'bg-[#F59E0B] text-black',
    panelMutedClass: 'text-black/75',
    barClass: 'bg-[#F59E0B]',
  },
];

export function DomainTracks() {
  return (
    <section id="domains" className="max-w-7xl mx-auto px-6 py-24 md:py-28 border-t border-[#E5E5E5]">
      <div className="max-w-xl mb-14">
        <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.015em] text-black">
          Domains we vet for
        </h2>
      </div>

      <div className="space-y-8">
        {DOMAIN_TRACKS.map((track) => (
          <TiltCard
            key={track.id}
            maxTilt={2}
            className="border border-[#E5E5E5] hover:border-black/40 rounded-2xl"
          >
            <article className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[300px]">
              {/* Left Distinct Colored Panel */}
              <div
                className={`lg:col-span-3 ${track.panelClass} p-8 md:p-9 flex flex-col justify-between min-h-[240px] border-b lg:border-b-0 lg:border-r border-[#E5E5E5]`}
              >
                <div className="space-y-3">
                  <h3 className="text-2xl font-medium tracking-normal leading-tight">
                    {track.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${track.panelMutedClass}`}>
                    {track.panelSummary}
                  </p>
                </div>

                <div className={`pt-8 font-mono text-[11px] uppercase tracking-wider ${track.panelMutedClass}`}>
                  {track.formatTag}
                </div>
              </div>

              {/* Middle Editorial Description & Arrow Link */}
              <div className="lg:col-span-5 p-8 md:p-9 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E5E5E5]">
                <div className="space-y-3">
                  <h4 className="text-xl font-medium tracking-normal text-black">
                    {track.rubricTitle}
                  </h4>
                  <p className="text-sm md:text-base leading-relaxed text-[#525252]">
                    {track.description}
                  </p>
                </div>

                <div className="pt-8">
                  <Link
                    to="/jobs"
                    className="inline-flex items-center gap-2 text-sm font-medium text-black hover:text-[#24B36B] transition-colors group"
                  >
                    <span className="border-b border-black/30 group-hover:border-[#24B36B] pb-0.5 transition-colors">
                      Explore Roles
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Right Practical Test & Matching Colored Bars */}
              <div className="lg:col-span-4 p-8 md:p-9 flex flex-col justify-center space-y-5">
                <div className="pb-3 border-b border-[#E5E5E5] font-mono text-xs font-medium text-black">
                  {track.practicalTest}
                </div>

                <div className="space-y-4">
                  {track.criteria.map((criterion) => (
                    <div key={criterion.name} className="space-y-2">
                      <span className="block text-sm font-medium text-black">
                        {criterion.name}
                      </span>
                      <div className="h-[3px] w-full rounded-full bg-[#E5E5E5] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${track.barClass} ${criterion.barWidthClass}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
