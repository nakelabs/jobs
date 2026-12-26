import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const WAVEFORM_BARS = [10, 18, 28, 14, 32, 22, 12, 26, 20, 14, 30, 18, 10, 22, 14, 10];

interface VettingStage {
  id: string;
  label: string;
  summary: string;
  details: string;
  highlights: string[];
}

const STAGES: VettingStage[] = [
  {
    id: 'stage-1',
    label: 'STAGE 01 (20M) • AI INTERVIEW',
    summary: 'Work ethic, ownership, and real-world domain scenarios.',
    details:
      'You complete a focused voice-first interview calibrated to your CV and track. The AI probes how you make trade-offs, handle pressure, and own outcomes, with progress auto-saved against network drops.',
    highlights: ['Audio-first', 'CV-calibrated', 'Unscripted follow-ups'],
  },
  {
    id: 'stage-2',
    label: 'STAGE 02 (20M) • PRACTICAL TEST',
    summary: 'Live coding, ledger audits, dispatch triage, or funnel tasks.',
    details:
      'Immediately after Stage 1, you enter a 20-minute hands-on workspace tailored to your domain: debugging code, flagging ledger errors, reallocating hub inventory, or diagnosing B2B funnel leaks.',
    highlights: ['Hands-on sandbox', 'Track-specific', 'Output recorded'],
  },
  {
    id: 'stage-3',
    label: 'RESULT • ONE-SHOT SCORECARD',
    summary: 'Ranked signal shared directly with hiring teams.',
    details:
      'Your interview transcript, audio clips, practical submission, and authenticity checks are compiled into one verified profile, matching you to open roles without repeating screenings.',
    highlights: ['Match across roles', 'No CV spam', '60-day cooldown'],
  },
];

const SCORECARD_METRICS = [
  { label: 'Work Ethic & Character', level: 'Verified', widthClass: 'w-11/12' },
  { label: 'Domain Scenarios', level: 'Strong', widthClass: 'w-5/6' },
  { label: 'Practical Execution', level: 'Passed', widthClass: 'w-11/12' },
  { label: 'Authenticity Signal', level: 'Clear', widthClass: 'w-full' },
];

export function AiInterviewPreview() {
  const [openStageId, setOpenStageId] = useState<string | null>('stage-1');

  const toggleStage = (id: string) => {
    setOpenStageId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="interview-preview"
      className="w-full bg-[#0A0A0A] text-white border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-white/10 lg:min-h-[460px]">
          {/* Left: Interactive Expandable Stages */}
          <div className="lg:col-span-7 py-14 md:py-20 lg:pr-14 flex flex-col justify-between space-y-10">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-[#24B36B]" aria-hidden="true" />
              <span>40-MIN TWO-STAGE VETTING</span>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {STAGES.map((stage) => {
                const isOpen = openStageId === stage.id;
                return (
                  <div key={stage.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => toggleStage(stage.id)}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-start justify-between gap-4 group cursor-pointer"
                    >
                      <div className="space-y-1.5">
                        <div className="font-mono text-xs tracking-wider text-[#55DB9C]">
                          {stage.label}
                        </div>
                        <p className="text-base md:text-lg font-normal text-white/95 leading-relaxed">
                          {stage.summary}
                        </p>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-white/50 group-hover:text-white shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-white' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-white/10 space-y-4">
                        <p className="text-sm text-white/75 leading-relaxed">
                          {stage.details}
                        </p>
                        <div className="flex flex-wrap items-end gap-5 pt-2">
                          {stage.highlights.map((tag) => (
                            <div
                              key={tag}
                              className="group/laptop inline-flex flex-col items-center select-none"
                            >
                              {/* Laptop Screen (text directly on screen, no inner box) */}
                              <div className="rounded-t-lg border border-white/25 bg-[#161618] px-4 pt-1.5 pb-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] group-hover/laptop:border-white/45 transition-colors">
                                {/* Tiny Webcam Dot */}
                                <div className="flex justify-center pb-1.5" aria-hidden="true">
                                  <span className="h-[2px] w-[2px] rounded-full bg-white/40" />
                                </div>
                                <div className="font-mono text-[11px] text-white/95 whitespace-nowrap flex items-center gap-2">
                                  <span
                                    className="h-1.5 w-1.5 rounded-full bg-[#24B36B] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{tag}</span>
                                </div>
                              </div>
                              {/* Sleek Laptop Base with Centered Thumb Notch */}
                              <div
                                className="relative h-[5px] w-[114%] rounded-b-md bg-white/35 flex justify-center"
                                aria-hidden="true"
                              >
                                <span className="h-[2px] w-5 rounded-b-sm bg-[#0A0A0A]/80" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 h-8" aria-label="Active audio waveform">
              {WAVEFORM_BARS.map((height, idx) => (
                <span
                  key={idx}
                  className="waveform-bar w-[2px] rounded-full bg-[#24B36B]/75"
                  style={{
                    height: `${height}px`,
                    animationDelay: `${idx * 0.08}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right: Quiet Typographic Scorecard */}
          <div className="lg:col-span-5 py-14 md:py-20 lg:pl-14 flex flex-col justify-center space-y-8 border-t lg:border-t-0 border-white/10">
            <div className="space-y-1.5">
              <div className="font-mono text-xs uppercase tracking-wider text-white/50">
                Scorecard Preview
              </div>
              <p className="text-sm text-white/65">
                How hiring teams evaluate every completed session.
              </p>
            </div>

            <div className="space-y-6">
              {SCORECARD_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-sm text-white/90">
                      {metric.label}
                    </span>
                    <span className="font-mono text-xs text-white/50">
                      {metric.level}
                    </span>
                  </div>
                  <div className="h-[3px] w-full bg-white/15 rounded-full overflow-hidden">
                    <div className={`h-full bg-[#55DB9C]/85 rounded-full ${metric.widthClass}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
