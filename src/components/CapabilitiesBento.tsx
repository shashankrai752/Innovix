import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Plus, ScanLine, Trash2, Warehouse } from 'lucide-react';
import {
  ADDON_INVOICE_ITEMS,
  CASHFLOW_SERIES,
  INITIAL_INVOICE_ITEMS,
  WAREHOUSE_STOCK,
} from '../data/content';
import { computeGstBreakdown, formatINR, type InvoiceLineItem } from '../utils/billing';

type GodownName = keyof typeof WAREHOUSE_STOCK;
const GODOWNS: GodownName[] = ['Central Hub', 'West Depot', 'Factory Floor'];

export function CapabilitiesBento() {
  const prefersReduced = useReducedMotion();

  // Interactive Invoice Builder state
  const [interState, setInterState] = useState(false);
  const [items, setItems] = useState<InvoiceLineItem[]>(INITIAL_INVOICE_ITEMS);
  const breakdown = computeGstBreakdown(items, interState);

  const nextAddon = ADDON_INVOICE_ITEMS.find(
    (addon) => !items.some((existing) => existing.id === addon.id)
  );

  const addSampleItem = () => {
    if (nextAddon) setItems((prev) => [...prev, nextAddon]);
  };

  const removeItem = (id: string) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== id) : prev));
  };

  // Interactive AI Bill Scan state
  const [scanVerified, setScanVerified] = useState(false);

  // Interactive Godown Inventory state
  const [activeGodown, setActiveGodown] = useState<GodownName>('Central Hub');
  const stockItems = WAREHOUSE_STOCK[activeGodown];

  // Cashflow SVG chart math
  const chartW = 540;
  const chartH = 170;
  const padX = 28;
  const padTop = 18;
  const padBottom = 26;
  const maxVal = 50;
  const toX = (i: number) =>
    padX + (i / (CASHFLOW_SERIES.length - 1)) * (chartW - padX * 2);
  const toY = (v: number) =>
    padTop + ((maxVal - v) / maxVal) * (chartH - padTop - padBottom);

  const billedPath = CASHFLOW_SERIES.map(
    (d, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)} ${toY(d.billed).toFixed(1)}`
  ).join(' ');
  const collectedPath = CASHFLOW_SERIES.map(
    (d, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)} ${toY(d.collected).toFixed(1)}`
  ).join(' ');
  const collectedArea = `${collectedPath} L${toX(CASHFLOW_SERIES.length - 1).toFixed(
    1
  )} ${(chartH - padBottom).toFixed(1)} L${toX(0).toFixed(1)} ${(
    chartH - padBottom
  ).toFixed(1)} Z`;

  return (
    <section id="capabilities" className="py-20 lg:py-28 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12 lg:mb-14">
          <p className="text-xs font-medium tracking-[0.04em] text-cyan-300">
            Core Capabilities
          </p>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.12] text-white">
            Interactive workflows, not static slide decks.
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Try the core mechanics below — switch GST jurisdictions, add line items, inspect
            godown batches, and watch AI extraction work on real MSME data.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Card 1: Live GST Invoice Builder (col-span-2) */}
          <div className="lg:col-span-2 obsidian-card obsidian-card-glow rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                  01. Live GST Invoice Engine
                </h3>
                <p className="text-sm text-slate-400 max-w-lg">
                  Automatic CGST + SGST vs IGST tax splitting, HSN validation, and clean
                  tabular totals computed instantly for every dispatch.
                </p>
              </div>

              {/* Intra-State vs Inter-State toggle */}
              <div
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#07090F] border border-white/[0.08] shrink-0 self-start"
                role="group"
                aria-label="GST supply type"
              >
                <button
                  type="button"
                  onClick={() => setInterState(false)}
                  aria-pressed={!interState}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    !interState
                      ? 'bg-indigo-500/25 text-white border border-indigo-400/40'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  Intra-State
                </button>
                <button
                  type="button"
                  onClick={() => setInterState(true)}
                  aria-pressed={interState}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    interState
                      ? 'bg-indigo-500/25 text-white border border-indigo-400/40'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  Inter-State
                </button>
              </div>
            </div>

            {/* Interactive Line Items Table */}
            <div className="rounded-xl border border-white/[0.07] bg-[#080B12] overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[460px]">
                <thead className="border-b border-white/[0.07] text-slate-400">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">Item / HSN</th>
                    <th className="py-2.5 px-3 font-medium text-right">Qty</th>
                    <th className="py-2.5 px-3 font-medium text-right">Rate</th>
                    <th className="py-2.5 px-3 font-medium text-right">GST</th>
                    <th className="py-2.5 px-4 font-medium text-right">Taxable</th>
                    <th className="py-2.5 pr-3 w-8"><span className="sr-only">Action</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {items.map((item) => (
                    <tr key={item.id} className="text-slate-200">
                      <td className="py-3 px-4">
                        <p className="font-medium text-white">{item.name}</p>
                        <p className="font-mono text-[11px] text-slate-500">HSN {item.hsn}</p>
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums">{item.qty}</td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums">
                        {formatINR(item.unitPrice)}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-cyan-300">
                        {item.gstRate}%
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-white font-medium">
                        {formatINR(item.qty * item.unitPrice)}
                      </td>
                      <td className="py-3 pr-3 text-right">
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          disabled={items.length <= 1}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 rounded text-slate-500 hover:text-rose-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer totals + Add SKU button */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pt-1">
              <button
                type="button"
                onClick={addSampleItem}
                disabled={!nextAddon}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium text-indigo-200 bg-indigo-500/10 border border-indigo-400/30 hover:bg-indigo-500/20 disabled:opacity-45 disabled:cursor-not-allowed transition-colors self-start whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{nextAddon ? 'Add sample SKU' : 'All sample SKUs added'}</span>
              </button>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 text-right sm:text-right w-full sm:w-auto">
                <div>
                  <p className="text-[11px] text-slate-400">Taxable</p>
                  <p
                    data-testid="invoice-taxable"
                    className="font-mono tabular-nums text-sm font-medium text-slate-200 mt-0.5"
                  >
                    {formatINR(breakdown.taxableValue)}
                  </p>
                </div>
                {!interState ? (
                  <>
                    <div>
                      <p className="text-[11px] text-slate-400">CGST</p>
                      <p className="font-mono tabular-nums text-sm font-medium text-cyan-300 mt-0.5">
                        {formatINR(breakdown.cgst)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400">SGST</p>
                      <p className="font-mono tabular-nums text-sm font-medium text-cyan-300 mt-0.5">
                        {formatINR(breakdown.sgst)}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="sm:col-span-2">
                    <p className="text-[11px] text-slate-400">IGST (Inter-State)</p>
                    <p
                      data-testid="invoice-igst"
                      className="font-mono tabular-nums text-sm font-medium text-cyan-300 mt-0.5"
                    >
                      {formatINR(breakdown.igst)}
                    </p>
                  </div>
                )}
                <div>
                  <p className="text-[11px] text-slate-400">Grand Total</p>
                  <p
                    data-testid="invoice-grand-total"
                    className="font-mono tabular-nums text-base font-semibold text-emerald-400 mt-0.5"
                  >
                    {formatINR(breakdown.grandTotal)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: AI Purchase Bill Scanner (col-span-1) */}
          <div className="obsidian-card obsidian-card-glow rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-1.5">
              <h3 className="text-lg font-semibold text-white tracking-tight">
                02. AI Purchase Bill Scan
              </h3>
              <p className="text-sm text-slate-400">
                Extracts supplier GSTIN, HSN codes, and line taxes from uploaded bills for
                one-click review.
              </p>
            </div>

            {/* Stylized SVG/HTML bill scan preview */}
            <div className="relative rounded-xl border border-white/[0.08] bg-[#080B12] p-4 overflow-hidden min-h-[220px] flex flex-col justify-between">
              {!scanVerified && !prefersReduced && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-cyan-400/20 to-cyan-400/45 border-b border-cyan-400/80 animate-scan-beam"
                />
              )}

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between text-[11px] text-slate-400 pb-2 border-b border-white/[0.06]">
                  <span className="font-mono">BILL-8824.pdf</span>
                  <span className={scanVerified ? 'text-emerald-400 font-medium' : 'text-cyan-300 font-medium'}>
                    {scanVerified ? 'Verified draft' : 'Fields mapped'}
                  </span>
                </div>

                <div className="flex justify-between items-center py-1 px-2 rounded bg-cyan-500/[0.06] border border-cyan-400/20">
                  <span className="text-slate-400">GSTIN</span>
                  <span className="font-mono text-slate-100">27AABCU9603R1ZM</span>
                </div>
                <div className="flex justify-between items-center py-1 px-2 rounded bg-indigo-500/[0.06] border border-indigo-400/20">
                  <span className="text-slate-400">HSN / Tax</span>
                  <span className="font-mono tabular-nums text-slate-100">8481 · 18%</span>
                </div>
                <div className="flex justify-between items-center py-1 px-2 rounded bg-emerald-500/[0.06] border border-emerald-400/20">
                  <span className="text-slate-400">Detected Total</span>
                  <span className="font-mono tabular-nums font-semibold text-emerald-400">
                    {formatINR(86494)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setScanVerified((prev) => !prev)}
                className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {scanVerified ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Approved · Re-scan sample</span>
                  </>
                ) : (
                  <>
                    <ScanLine className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
                    <span>Approve extracted bill</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Card 3: Multi-Godown Inventory (col-span-1) */}
          <div className="obsidian-card obsidian-card-glow rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-1.5">
              <h3 className="text-lg font-semibold text-white tracking-tight">
                03. Multi-Godown Stock
              </h3>
              <p className="text-sm text-slate-400">
                Real-time batch quantities across warehouses, retail counters, and factory
                floors with reorder triggers.
              </p>
            </div>

            <div className="space-y-3">
              <div
                className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#07090F] border border-white/[0.08]"
                role="tablist"
                aria-label="Warehouse locations"
              >
                {GODOWNS.map((name) => {
                  const active = activeGodown === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveGodown(name)}
                      className={`px-2 py-1.5 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors duration-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        active
                          ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/35'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      {name.split(' ')[0]}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-[#080B12] divide-y divide-white/[0.05]">
                {stockItems.map((item) => {
                  const low = item.qty <= item.reorderAt;
                  return (
                    <div key={item.sku} className="p-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-white truncate">{item.name}</p>
                        <p className="font-mono text-[10px] text-slate-500 mt-0.5">
                          {item.sku} · Batch {item.batch}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono tabular-nums text-xs font-semibold text-white">
                          {item.qty}
                        </p>
                        <p
                          className={`text-[10px] font-medium ${
                            low ? 'text-amber-300' : 'text-emerald-400'
                          }`}
                        >
                          {low ? 'Reorder' : 'In stock'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Warehouse className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                  <span>{activeGodown}</span>
                </span>
                <span className="font-mono tabular-nums text-slate-300">
                  {formatINR(
                    stockItems.reduce((sum, s) => sum + s.qty * s.unitValue, 0)
                  )}{' '}
                  value
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: Cashflow, Aging & Tally Sync Chart (col-span-2) */}
          <div className="lg:col-span-2 obsidian-card obsidian-card-glow rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                  04. Collections &amp; Accounting Sync
                </h3>
                <p className="text-sm text-slate-400 max-w-lg">
                  Track billed revenue versus settled bank credits, spot overdue accounts
                  early, and ship clean GSTR and Tally XML packs every month.
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] shrink-0">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <span className="w-2.5 h-0.5 rounded bg-indigo-400" aria-hidden="true" />
                  <span>Billed</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <span className="w-2.5 h-0.5 rounded bg-emerald-400" aria-hidden="true" />
                  <span>Collected</span>
                </span>
              </div>
            </div>

            {/* Inline SVG chart */}
            <div className="rounded-xl border border-white/[0.07] bg-[#080B12] p-3 sm:p-4">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Six month billed versus collected revenue trend in lakhs"
              >
                <defs>
                  <linearGradient id="cashArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[10, 25, 40].map((tick) => (
                  <g key={tick}>
                    <line
                      x1={padX}
                      y1={toY(tick)}
                      x2={chartW - padX}
                      y2={toY(tick)}
                      stroke="rgba(255,255,255,0.06)"
                      strokeDasharray="3 5"
                    />
                    <text
                      x={4}
                      y={toY(tick) + 3}
                      fill="#64748B"
                      fontSize="10"
                      fontFamily="ui-monospace, SFMono-Regular, monospace"
                    >
                      ₹{tick}L
                    </text>
                  </g>
                ))}

                <path d={collectedArea} fill="url(#cashArea)" />

                <path
                  d={billedPath}
                  fill="none"
                  stroke="#818CF8"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />
                <path
                  d={collectedPath}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {CASHFLOW_SERIES.map((d, i) => (
                  <g key={d.month}>
                    <circle
                      cx={toX(i)}
                      cy={toY(d.billed)}
                      r="2.4"
                      fill="#818CF8"
                      stroke="#080B12"
                      strokeWidth="1"
                    />
                    <circle
                      cx={toX(i)}
                      cy={toY(d.collected)}
                      r="3.2"
                      fill="#10B981"
                      stroke="#080B12"
                      strokeWidth="1.5"
                    />
                    <text
                      x={toX(i)}
                      y={chartH - 6}
                      textAnchor="middle"
                      fill="#94A3B8"
                      fontSize="10.5"
                      fontFamily="ui-monospace, SFMono-Regular, monospace"
                    >
                      {d.month}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs pt-1">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-slate-400">
                <span>
                  Receivable DSO:{' '}
                  <strong className="font-mono tabular-nums text-white font-medium">
                    19 days
                  </strong>
                </span>
                <span aria-hidden="true" className="text-slate-700">·</span>
                <span>
                  Collection Ratio:{' '}
                  <strong className="font-mono tabular-nums text-emerald-400 font-medium">
                    95.9%
                  </strong>
                </span>
              </div>
              <a
                href="#pricing"
                className="inline-flex items-center gap-1 text-indigo-300 hover:text-white font-medium transition-colors"
              >
                <span>Estimate your savings</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
