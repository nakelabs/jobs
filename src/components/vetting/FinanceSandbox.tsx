import { useState } from 'react';
import { Flag } from 'lucide-react';

interface LedgerRow {
  id: string;
  invoiceNo: string;
  vendor: string;
  subtotal: number;
  vat: number;
  wht: number;
  netPayable: number;
}

const LEDGER_ROWS: LedgerRow[] = [
  {
    id: 'row_1',
    invoiceNo: 'INV-4091',
    vendor: 'MainOne Fiber Ltd',
    subtotal: 400000,
    vat: 30000,
    wht: 20000,
    netPayable: 410000,
  },
  {
    id: 'row_2',
    invoiceNo: 'INV-4092',
    vendor: 'KwikRoute Fleet',
    subtotal: 200000,
    vat: 15000,
    wht: 10000,
    netPayable: 205000,
  },
  {
    id: 'row_3',
    invoiceNo: 'INV-4092',
    vendor: 'KwikRoute Fleet',
    subtotal: 200000,
    vat: 15000,
    wht: 10000,
    netPayable: 205000,
  },
  {
    id: 'row_4',
    invoiceNo: 'INV-4093',
    vendor: 'Zuri Office Supplies',
    subtotal: 100000,
    vat: 12000,
    wht: 5000,
    netPayable: 107000,
  },
  {
    id: 'row_5',
    invoiceNo: 'INV-4094',
    vendor: 'Lagos Power Co',
    subtotal: 500000,
    vat: 37500,
    wht: 25000,
    netPayable: 512500,
  },
  {
    id: 'row_6',
    invoiceNo: 'INV-4095',
    vendor: 'Abuja Cloud Hosting',
    subtotal: 300000,
    vat: 22500,
    wht: 15000,
    netPayable: 280000,
  },
];

interface FinanceSandboxProps {
  onSubmit: () => void;
}

export function FinanceSandbox({ onSubmit }: FinanceSandboxProps) {
  const [selectedId, setSelectedId] = useState<string>(LEDGER_ROWS[1].id);
  const [flagged, setFlagged] = useState<Record<string, string>>({});

  const selectedRow = LEDGER_ROWS.find((r) => r.id === selectedId) ?? LEDGER_ROWS[0];
  const currentNote = flagged[selectedRow.id] ?? '';

  const toggleFlag = (id: string) => {
    setFlagged((prev) => {
      if (id in prev) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: '' };
    });
  };

  const updateNote = (id: string, note: string) => {
    setFlagged((prev) => ({ ...prev, [id]: note }));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Accounting Table */}
        <div className="lg:col-span-8 border border-[#E5E5E5] rounded-xl overflow-hidden bg-white">
          <div className="p-5 border-b border-[#E5E5E5] flex items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
                20m Ledger &amp; Reconciliation Audit
              </span>
              <h2 className="text-lg font-medium tracking-normal text-black">
                Flag planted errors (7.5% VAT, 5% WHT, or duplicates)
              </h2>
            </div>
            <span className="font-mono text-xs text-[#525252] tabular-nums">
              Flagged: {Object.keys(flagged).length}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E5E5] bg-[#F5F5F5] font-mono text-[11px] uppercase tracking-wider text-[#525252]">
                  <th className="py-3 px-4">Invoice</th>
                  <th className="py-3 px-4">Vendor</th>
                  <th className="py-3 px-4 text-right">Subtotal (₦)</th>
                  <th className="py-3 px-4 text-right">VAT</th>
                  <th className="py-3 px-4 text-right">WHT</th>
                  <th className="py-3 px-4 text-right">Net Payable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5] text-sm">
                {LEDGER_ROWS.map((row) => {
                  const isFlagged = row.id in flagged;
                  const isSelected = row.id === selectedId;
                  return (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedId(row.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#F5F5F5]'
                          : 'hover:bg-[#F5F5F5]/60'
                      }`}
                    >
                      <td className="py-3.5 px-4 font-mono text-xs text-black flex items-center gap-2">
                        {isFlagged && (
                          <Flag className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                        )}
                        <span>{row.invoiceNo}</span>
                      </td>
                      <td className="py-3.5 px-4 text-black">{row.vendor}</td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums">
                        {row.subtotal.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums">
                        {row.vat.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums">
                        {row.wht.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs font-medium tabular-nums">
                        {row.netPayable.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Flag & Correction Panel */}
        <div className="lg:col-span-4 border border-[#E5E5E5] rounded-xl p-6 bg-[#F5F5F5] space-y-4">
          <div className="space-y-1">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
              Selected Entry
            </div>
            <div className="text-base font-medium text-black">
              {selectedRow.invoiceNo} • {selectedRow.vendor}
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleFlag(selectedRow.id)}
            className={`w-full rounded-lg px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
              selectedRow.id in flagged
                ? 'bg-[#F59E0B] text-black'
                : 'border border-[#000000] bg-white text-black hover:bg-[#000000] hover:text-white'
            }`}
          >
            {selectedRow.id in flagged ? 'Unflag Row' : 'Flag Discrepancy'}
          </button>

          <div className="space-y-1.5">
            <label
              htmlFor="financeCorrection"
              className="block font-mono text-[11px] uppercase tracking-wider text-[#525252]"
            >
              Audit Note / Correction
            </label>
            <textarea
              id="financeCorrection"
              rows={4}
              value={currentNote}
              onChange={(e) => updateNote(selectedRow.id, e.target.value)}
              placeholder="Explain the error (e.g., duplicate invoice, 7.5% VAT should be ₦7,500)..."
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
