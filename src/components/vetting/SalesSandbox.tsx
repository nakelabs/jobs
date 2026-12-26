import { useState } from 'react';

interface SalesSandboxProps {
  onSubmit: () => void;
}

const FUNNEL_METRICS = [
  { stage: 'Qualified B2B Demos', count: '120 / mo', note: 'Inbound + Outbound' },
  { stage: 'Proposals Sent', count: '84 / mo', note: '70% demo-to-proposal' },
  { stage: 'Procurement Review', count: '22 / mo', note: 'Drop-off: 74% stalled' },
  { stage: 'Closed Won', count: '9 / mo', note: 'Avg cycle: 68 days' },
];

export function SalesSandbox({ onSubmit }: SalesSandboxProps) {
  const [diagnosis, setDiagnosis] = useState('');
  const [objectionResponse, setObjectionResponse] = useState('');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Conversion Funnel Metrics Card */}
        <div className="lg:col-span-5 border border-[#E5E5E5] rounded-xl p-6 bg-white space-y-5">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
              20m Pipeline &amp; Funnel Audit
            </span>
            <h2 className="text-xl font-medium tracking-normal text-black">
              Enterprise Funnel Snapshot
            </h2>
          </div>

          <div className="divide-y divide-[#E5E5E5]">
            {FUNNEL_METRICS.map((item) => (
              <div key={item.stage} className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-black">{item.stage}</div>
                  <div className="text-xs text-[#525252]">{item.note}</div>
                </div>
                <span className="font-mono text-xs font-medium text-black tabular-nums">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Diagnosis & Objection Handling Form */}
        <div className="lg:col-span-7 border border-[#E5E5E5] rounded-xl p-6 bg-[#F5F5F5] space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="funnelDiagnosis" className="block text-xs font-medium text-black">
              1. Funnel Leak Diagnosis (Where &amp; why deals are stalling)
            </label>
            <textarea
              id="funnelDiagnosis"
              rows={3}
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="Diagnose the 74% drop between Proposal and Procurement Review..."
              className="w-full rounded-lg border border-[#E5E5E5] bg-white p-3 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="objectionResponse" className="block text-xs font-medium text-black">
              2. Live Objection Handling: “Your pricing is 20% higher than our local vendor.”
            </label>
            <textarea
              id="objectionResponse"
              rows={4}
              value={objectionResponse}
              onChange={(e) => setObjectionResponse(e.target.value)}
              placeholder="Write your exact response anchoring on ROI, compliance, and SLA guarantees..."
              className="w-full rounded-lg border border-[#E5E5E5] bg-white p-3 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-2 border-t border-[#E5E5E5]">
        <button
          type="button"
          onClick={onSubmit}
          className="rounded-lg bg-[#000000] px-6 py-3 text-sm font-medium text-white hover:bg-[#F59E0B] hover:text-black transition-colors cursor-pointer"
        >
          Submit Practical Test
        </button>
      </div>
    </div>
  );
}
