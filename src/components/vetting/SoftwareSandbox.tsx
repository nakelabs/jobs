import { useState } from 'react';
import { Play } from 'lucide-react';

interface SoftwareSandboxProps {
  onSubmit: () => void;
}

const STARTER_CODE = `def reconcile_payouts(ledger_rows, settlement_rows):
    """
    Return IDs of transactions present in ledger_rows
    whose settled amount does not match or is duplicated.
    """
    settled_map = {}
    flagged = []

    for row in settlement_rows:
        tx_id = row["tx_id"]
        settled_map[tx_id] = settled_map.get(tx_id, 0) + row["amount"]

    for entry in ledger_rows:
        tx_id = entry["tx_id"]
        if settled_map.get(tx_id) != entry["amount"]:
            flagged.append(tx_id)

    return sorted(set(flagged))
`;

export function SoftwareSandbox({ onSubmit }: SoftwareSandboxProps) {
  const [code, setCode] = useState(STARTER_CODE);
  const [testOutput, setTestOutput] = useState<string | null>(null);

  const lineCount = code.split('\n').length;

  const handleRunTests = () => {
    const hasReturn = code.includes('return');
    const hasLoop = code.includes('for ');
    if (hasReturn && hasLoop) {
      setTestOutput(
        'PASS: 3/3 test cases passed\n• test_exact_match: OK (2ms)\n• test_duplicate_settlement: OK (3ms)\n• test_missing_payout: OK (1ms)'
      );
    } else {
      setTestOutput('FAIL: Expected function to iterate and return flagged IDs.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Problem Prompt & Test Cases */}
        <div className="lg:col-span-5 border border-[#E5E5E5] rounded-xl p-6 bg-white space-y-5">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
              20m Live Coding &amp; Debugging Sandbox
            </span>
            <h2 className="text-xl font-medium tracking-normal text-black">
              Idempotent Payout Reconciliation
            </h2>
          </div>

          <p className="text-sm text-[#525252] leading-relaxed">
            Given <code className="font-mono text-xs bg-[#F5F5F5] px-1.5 py-0.5 rounded">ledger_rows</code> and{' '}
            <code className="font-mono text-xs bg-[#F5F5F5] px-1.5 py-0.5 rounded">settlement_rows</code>, return a sorted list of unique{' '}
            <code className="font-mono text-xs bg-[#F5F5F5] px-1.5 py-0.5 rounded">tx_id</code> values where the total settled amount differs from the expected ledger amount or a payout is missing.
          </p>

          <div className="border-t border-[#E5E5E5] pt-4 space-y-2.5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
              Sample Test Cases
            </div>
            <pre className="font-mono text-xs bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg p-3 overflow-x-auto text-black leading-relaxed">
{`Input:
  ledger = [{"tx_id": "TX-1", "amount": 50000}]
  settled = [{"tx_id": "TX-1", "amount": 50000}, {"tx_id": "TX-1", "amount": 50000}]
Expected: ["TX-1"]`}
            </pre>
          </div>
        </div>

        {/* Right: Code Editor + Test Runner */}
        <div className="lg:col-span-7 border border-[#E5E5E5] rounded-xl overflow-hidden bg-[#0A0A0A] text-white">
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <span className="font-mono text-xs text-white/70">reconcile.py</span>
            <button
              type="button"
              onClick={handleRunTests}
              className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1.5 font-mono text-xs text-white hover:bg-[#F59E0B] hover:text-black transition-colors cursor-pointer"
            >
              <Play className="w-3 h-3" />
              <span>Run Tests</span>
            </button>
          </div>

          <div className="flex font-mono text-xs leading-6">
            <div
              className="select-none py-4 px-3 text-right text-white/30 bg-white/[0.02] border-r border-white/10"
              aria-hidden="true"
            >
              {Array.from({ length: lineCount }).map((_, idx) => (
                <div key={idx}>{idx + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              rows={16}
              aria-label="Code editor"
              className="w-full bg-transparent p-4 text-white focus:outline-none resize-y font-mono text-xs leading-6"
            />
          </div>

          {testOutput && (
            <div className="border-t border-white/10 bg-[#121212] p-4 font-mono text-xs text-[#55DB9C] whitespace-pre-wrap">
              {testOutput}
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2 border-t border-[#E5E5E5]">
        <button
          type="button"
          onClick={onSubmit}
          className="rounded-lg bg-[#000000] px-6 py-3 text-sm font-medium text-white hover:bg-[#F59E0B] hover:text-black transition-colors cursor-pointer"
        >
          Submit Solution &amp; Finish Practical Test
        </button>
      </div>
    </div>
  );
}
