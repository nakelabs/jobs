import { useState } from 'react';

interface OperationsSandboxProps {
  onSubmit: () => void;
}

export function OperationsSandbox({ onSubmit }: OperationsSandboxProps) {
  const [abujaAlloc, setAbujaAlloc] = useState('120');
  const [kadunaAlloc, setKadunaAlloc] = useState('80');
  const [escalationPlan, setEscalationPlan] = useState('');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Order Manifest & Warehouse Stock Limits */}
        <div className="lg:col-span-5 border border-[#E5E5E5] rounded-xl p-6 bg-white space-y-5">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
              20m Dispatch &amp; Inventory Triage
            </span>
            <h2 className="text-xl font-medium tracking-normal text-black">
              Hub Stock Disruption
            </h2>
          </div>

          <p className="text-sm text-[#525252] leading-relaxed">
            Your primary supplier delayed 100 units to the Wuse Hub. Allocate remaining stock across priority corridors while protecting same-day pharmacy SLAs.
          </p>

          <div className="border-t border-[#E5E5E5] pt-4 space-y-3 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-[#525252]">Available Wuse Hub Stock</span>
              <span className="font-medium text-black tabular-nums">200 units</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#525252]">Abuja Priority Orders</span>
              <span className="font-medium text-black tabular-nums">150 units (SLA: 4h)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#525252]">Kaduna Cold-Chain</span>
              <span className="font-medium text-black tabular-nums">100 units (SLA: 6h)</span>
            </div>
          </div>
        </div>

        {/* Right: Interactive Allocation & Escalation Plan */}
        <div className="lg:col-span-7 border border-[#E5E5E5] rounded-xl p-6 bg-[#F5F5F5] space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="abujaUnits" className="block text-xs font-medium text-black">
                Abuja Allocation (Units)
              </label>
              <input
                id="abujaUnits"
                type="number"
                value={abujaAlloc}
                onChange={(e) => setAbujaAlloc(e.target.value)}
                className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums text-black focus:border-black focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="kadunaUnits" className="block text-xs font-medium text-black">
                Kaduna Allocation (Units)
              </label>
              <input
                id="kadunaUnits"
                type="number"
                value={kadunaAlloc}
                onChange={(e) => setKadunaAlloc(e.target.value)}
                className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums text-black focus:border-black focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="escalationPlan" className="block text-xs font-medium text-black">
              Short Escalation &amp; Vendor SLA Plan
            </label>
            <textarea
              id="escalationPlan"
              rows={5}
              value={escalationPlan}
              onChange={(e) => setEscalationPlan(e.target.value)}
              placeholder="Outline how you communicate the shortfall, reroute backup fleet, and enforce supplier SLA penalties..."
              className="w-full rounded-lg border border-[#E5E5E5] bg-white p-3.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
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
