import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, CheckCircle2, FileText, Layers, ShieldCheck } from 'lucide-react';
import { EmailLink } from './BrandMark';
import { formatINR } from '../utils/billing';

type HeroTab = 'billing' | 'inventory' | 'gst';

const HERO_TABS: { id: HeroTab; label: string }[] = [
  { id: 'billing', label: 'Billing' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'gst', label: 'GST Ready' },
];

const HERO_INVOICES = [
  { id: 'INV-2026-1091', client: 'Deccan Alloy Works', gst: '18%', amount: 184200, status: 'Paid' },
  { id: 'INV-2026-1092', client: 'Surya Packaging Pvt Ltd', gst: '12%', amount: 96450, status: 'Sent' },
  { id: 'INV-2026-1093', client: 'Apex Polymer Traders', gst: '18%', amount: 241800, status: 'Paid' },
  { id: 'INV-2026-1094', client: 'Metro Tools & Supply', gst: '18%', amount: 64120, status: 'Verified' },
];

const HERO_STOCK = [
  { sku: 'SS304-VLV', name: 'Precision Valve Assembly', stock: 148, godown: 'Central Hub', state: 'Healthy' },
  { sku: 'HYD-10M', name: 'Hydraulic Hose Roll 10m', stock: 24, godown: 'Central Hub', state: 'Reorder' },
  { sku: 'FLW-902', name: 'Digital Flow Gauge Unit', stock: 62, godown: 'West Depot', state: 'Healthy' },
  { sku: 'PCB-440', name: 'Servo Control Board', stock: 36, godown: 'Factory Floor', state: 'Healthy' },
];

const HERO_GST = [
  { returnName: 'GSTR-1 (Outward)', period: 'Dec 2026', liability: 384620, state: 'Validated' },
  { returnName: 'GSTR-2B (ITC Match)', period: 'Dec 2026', liability: 218140, state: '99.4% matched' },
  { returnName: 'GSTR-3B Summary', period: 'Dec 2026', liability: 166480, state: 'Ready' },
  { returnName: 'Tally XML Export', period: 'Batch #42', liability: 586570, state: 'Synced' },
];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<HeroTab>('billing');
  const [tilt, setTilt] = useState({ rx: 6, ry: -7 });
  const prefersReduced = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.max(-4, Math.min(12, 6 - py * 10)),
      ry: Math.max(-14, Math.min(6, -7 + px * 12)),
    });
  };

  const resetTilt = () => setTilt({ rx: 6, ry: -7 });

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06]"
    >
      {/* Subtle blueprint background & radial ambient glow */}
      <div className="absolute inset-0 blueprint-grid opacity-70 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-36 left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(99,102,241,0.22) 0%, rgba(34,211,238,0.08) 38%, rgba(6,7,11,0) 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-xs font-medium tracking-[0.04em] text-cyan-300/90"
            >
              Custom Billing · Inventory · AI Workflows
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.25rem,4.4vw,3.95rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-white"
            >
              Billing software built around how your business actually runs.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="text-base sm:text-[17px] leading-[1.65] text-slate-400 max-w-[54ch]"
            >
              INNOVIX engineers AI-integrated GST billing, multi-godown inventory, and
              automated finance workflows for growing Indian MSMEs — without forcing your
              team into rigid templates or side spreadsheets.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <EmailLink size="lg" showArrow />
              <a
                href="#architecture"
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-lg text-sm font-medium text-slate-200 border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Explore 3D architecture</span>
                <ArrowDownRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Quiet inline proof strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400"
            >
              <span className="whitespace-nowrap">Built for MSMEs across India</span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-600">·</span>
              <span className="whitespace-nowrap">GST &amp; e-Invoice ready</span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-600">·</span>
              <span className="whitespace-nowrap">Tally-compatible exports</span>
            </motion.div>
          </div>

          {/* Right interactive 3D command preview */}
          <div
            className="lg:col-span-6 perspective-stage"
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              style={{
                transform: prefersReduced
                  ? 'none'
                  : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative preserve-3d rounded-2xl border border-white/[0.11] bg-[#0C0F17]/95 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9),0_0_60px_-24px_rgba(99,102,241,0.45)] overflow-hidden"
            >
              {/* Luminous top hairline */}
              <div
                className="h-[1px] w-full bg-gradient-to-r from-transparent via-indigo-400/70 to-cyan-400/60"
                aria-hidden="true"
              />

              {/* Window toolbar */}
              <div className="px-4 sm:px-5 py-3.5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3 bg-[#090C13]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-xs font-medium text-slate-300 truncate">
                    INNOVIX Workspace
                  </span>
                </div>

                {/* Interactive segmented tabs */}
                <div
                  role="tablist"
                  aria-label="Workspace preview modules"
                  className="inline-flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/[0.06]"
                >
                  {HERO_TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          isActive
                            ? 'bg-indigo-500/25 text-white border border-indigo-400/40'
                            : 'text-slate-400 hover:text-slate-200 border border-transparent'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* KPI header strip */}
              <div className="grid grid-cols-3 divide-x divide-white/[0.06] border-b border-white/[0.07] bg-[#0B0E16]">
                <div className="p-3.5 sm:p-4">
                  <p className="text-[11px] text-slate-400">Billed MTD</p>
                  <p className="mt-1 font-mono tabular-nums text-sm sm:text-base font-semibold text-white">
                    {formatINR(4460000)}
                  </p>
                </div>
                <div className="p-3.5 sm:p-4">
                  <p className="text-[11px] text-slate-400">Collected</p>
                  <p className="mt-1 font-mono tabular-nums text-sm sm:text-base font-semibold text-emerald-400">
                    {formatINR(4280500)}
                  </p>
                </div>
                <div className="p-3.5 sm:p-4">
                  <p className="text-[11px] text-slate-400">GST Match</p>
                  <p className="mt-1 font-mono tabular-nums text-sm sm:text-base font-semibold text-cyan-300">
                    99.4%
                  </p>
                </div>
              </div>

              {/* Dynamic view panel */}
              <div className="p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-300 font-medium">
                    {activeTab === 'billing' && <FileText className="w-3.5 h-3.5 text-indigo-400" />}
                    {activeTab === 'inventory' && <Layers className="w-3.5 h-3.5 text-cyan-400" />}
                    {activeTab === 'gst' && <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />}
                    {activeTab === 'billing' && 'Recent Tax Invoices'}
                    {activeTab === 'inventory' && 'Live Godown Stock'}
                    {activeTab === 'gst' && 'Compliance & Exports'}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">FY 2026-27</span>
                </div>

                <div className="divide-y divide-white/[0.06] border border-white/[0.07] rounded-xl bg-[#090C13]/80 overflow-hidden">
                  {activeTab === 'billing' &&
                    HERO_INVOICES.map((inv) => (
                      <div
                        key={inv.id}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-slate-100 truncate">{inv.client}</p>
                          <p className="font-mono text-[11px] text-slate-400">
                            {inv.id} · GST {inv.gst}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-mono tabular-nums font-medium text-white">
                            {formatINR(inv.amount)}
                          </p>
                          <p
                            className={`text-[11px] font-medium ${
                              inv.status === 'Paid' || inv.status === 'Verified'
                                ? 'text-emerald-400'
                                : 'text-indigo-300'
                            }`}
                          >
                            {inv.status}
                          </p>
                        </div>
                      </div>
                    ))}

                  {activeTab === 'inventory' &&
                    HERO_STOCK.map((item) => (
                      <div
                        key={item.sku}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-slate-100 truncate">{item.name}</p>
                          <p className="font-mono text-[11px] text-slate-400">
                            {item.sku} · {item.godown}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-mono tabular-nums font-medium text-white">
                            {item.stock} units
                          </p>
                          <p
                            className={`text-[11px] font-medium ${
                              item.state === 'Reorder' ? 'text-amber-300' : 'text-emerald-400'
                            }`}
                          >
                            {item.state}
                          </p>
                        </div>
                      </div>
                    ))}

                  {activeTab === 'gst' &&
                    HERO_GST.map((row) => (
                      <div
                        key={row.returnName}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-slate-100 truncate">{row.returnName}</p>
                          <p className="font-mono text-[11px] text-slate-400">{row.period}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-mono tabular-nums font-medium text-white">
                            {formatINR(row.liability)}
                          </p>
                          <p className="inline-flex items-center justify-end gap-1 text-[11px] font-medium text-emerald-400">
                            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                            <span>{row.state}</span>
                          </p>
                        </div>
                      </div>
                    ))}
                </div>

                {/* Inline SVG collection curve sparkline */}
                <div className="rounded-xl border border-white/[0.06] bg-[#090C13]/70 px-4 py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] text-slate-400">6-Month Collection Velocity</p>
                    <p className="font-mono tabular-nums text-xs font-semibold text-emerald-400 mt-0.5">
                      +34.2% faster settlement
                    </p>
                  </div>
                  <svg
                    viewBox="0 0 180 42"
                    className="w-36 sm:w-44 h-10 shrink-0 overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="heroSparkFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 34 L34 29 L68 25 L102 18 L138 13 L180 5 L180 42 L0 42 Z"
                      fill="url(#heroSparkFill)"
                    />
                    <motion.path
                      d="M0 34 L34 29 L68 25 L102 18 L138 13 L180 5"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={prefersReduced ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <circle cx="180" cy="5" r="3.5" fill="#10B981" stroke="#06070B" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
