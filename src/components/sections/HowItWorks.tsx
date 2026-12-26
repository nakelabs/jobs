import { TiltCard } from '../ui/TiltCard';

const STEPS = [
  {
    number: '01',
    title: 'Apply or Post',
    description:
      'Employers define the role and rubric; experts upload a CV and pick their domain track.',
    meta: 'ROLE RUBRIC OR CV UPLOAD',
  },
  {
    number: '02',
    title: '40-Min Vetting',
    description:
      'Candidates complete a 20-minute AI interview followed immediately by a 20-minute hands-on practical test.',
    meta: '20M INTERVIEW + 20M SANDBOX',
  },
  {
    number: '03',
    title: 'Review & Hire',
    description:
      'Only proven performers make the shortlist. Inspect ranked scorecards and practical outputs to hire fast.',
    meta: 'SCORECARDS + AUDIO + OUTPUT',
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="max-w-7xl mx-auto px-6 py-24 md:py-28 border-t border-[#E5E5E5]"
    >
      <div className="mb-14">
        <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.015em] text-black">
          Built for signal, not CV spam.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {STEPS.map((step) => (
          <TiltCard
            key={step.number}
            maxTilt={4}
            className="border border-[#E5E5E5] hover:border-black/40 rounded-2xl p-8 md:p-10 min-h-[290px]"
          >
            <div className="flex flex-col justify-between h-full space-y-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-3xl font-normal tracking-tight text-black/20 tabular-nums">
                    {step.number}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full bg-[#24B36B]"
                    aria-hidden="true"
                  />
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xl font-medium tracking-normal text-black">
                    {step.title}
                  </h3>
                  <p className="text-sm md:text-base text-[#525252] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E5E5E5] font-mono text-[11px] uppercase tracking-wider text-[#525252]">
                {step.meta}
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
