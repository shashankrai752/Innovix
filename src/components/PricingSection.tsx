import { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../data/content';
import {
  computePlanPrice,
  computeRoiEstimate,
  formatINR,
  type BillingCycle,
} from '../utils/billing';
import { EmailLink } from './BrandMark';

export function PricingSection() {
  const [cycle, setCycle] = useState<BillingCycle>('annual');
  const [monthlyInvoices, setMonthlyInvoices] = useState<number>(600);
  const [teamMembers, setTeamMembers] = useState<number>(5);

  const roi = computeRoiEstimate({ monthlyInvoices, teamMembers });

  return (
    <section id="pricing" className="py-20 lg:py-28 border-b border-white/[0.06] relative">
      <div
        className="absolute bottom-0 right-1/4 w-[620px] h-[360px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(139,92,246,0.14) 0%, rgba(6,7,11,0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header + Billing Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.04em] text-indigo-300">
              Transparent Pricing
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.12] text-white">
              Plans that scale with your invoice volume.
            </h2>
            <p className="text-base text-slate-400 leading-relaxed">
              Every plan includes initial data migration, GST setup, and direct email
              onboarding. Annual billing saves 20%.
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0C0F17] border border-white/[0.08] self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => setCycle('monthly')}
              aria-pressed={cycle === 'monthly'}
              className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                cycle === 'monthly'
                  ? 'bg-indigo-500/25 text-white border border-indigo-400/45'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setCycle('annual')}
              aria-pressed={cycle === 'annual'}
              className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                cycle === 'annual'
                  ? 'bg-indigo-500/25 text-white border border-indigo-400/45'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              Annual · Save 20%
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const { amount, savingsPerYear } = computePlanPrice(plan.monthlyBase, cycle);
            const isHighlighted = Boolean(plan.highlight);

            return (
              <article
                key={plan.id}
                className={`relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-7 border transition-colors ${
                  isHighlighted
                    ? 'bg-gradient-to-b from-[#13182A] to-[#0C0F17] border-indigo-400/55 shadow-[0_24px_70px_-24px_rgba(99,102,241,0.4)]'
                    : 'obsidian-card'
                }`}
              >
                {isHighlighted && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#22D3EE]"
                  />
                )}

                <div className="space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                    <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/[0.07]">
                    {amount !== null ? (
                      <div className="flex items-baseline gap-1.5">
                        <span
                          data-testid={`price-${plan.id}`}
                          className="font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-white tracking-tight"
                        >
                          {formatINR(amount)}
                        </span>
                        <span className="text-xs text-slate-400">/ month</span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                          Tailored
                        </span>
                        <span className="text-xs text-slate-400">quote</span>
                      </div>
                    )}
                    <p className="text-xs text-emerald-400/90 mt-1.5 min-h-[18px]">
                      {savingsPerYear > 0
                        ? `Save ${formatINR(savingsPerYear)} per year`
                        : plan.footnote}
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isHighlighted ? 'text-cyan-300' : 'text-indigo-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <EmailLink
                  variant={isHighlighted ? 'primary' : 'secondary'}
                  size="lg"
                  className="w-full"
                  showArrow
                />
              </article>
            );
          })}
        </div>

        {/* Interactive MSME ROI Estimator */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#0C0F17] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.04em] text-cyan-300">
                  Savings Estimator
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  Estimate annual hours and billing overhead saved.
                </h3>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="invoices-slider" className="text-slate-300 font-medium">
                      Monthly invoices &amp; purchase bills
                    </label>
                    <span className="font-mono tabular-nums text-white font-semibold">
                      {monthlyInvoices.toLocaleString('en-IN')} / mo
                    </span>
                  </div>
                  <input
                    id="invoices-slider"
                    type="range"
                    min={100}
                    max={3000}
                    step={50}
                    value={monthlyInvoices}
                    onChange={(e) => setMonthlyInvoices(Number(e.target.value))}
                    className="innovix-range w-full"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="team-slider" className="text-slate-300 font-medium">
                      Billing &amp; warehouse staff
                    </label>
                    <span className="font-mono tabular-nums text-white font-semibold">
                      {teamMembers} {teamMembers === 1 ? 'person' : 'people'}
                    </span>
                  </div>
                  <input
                    id="team-slider"
                    type="range"
                    min={1}
                    max={25}
                    step={1}
                    value={teamMembers}
                    onChange={(e) => setTeamMembers(Number(e.target.value))}
                    className="innovix-range w-full"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-white/[0.07] bg-[#080B12] p-5">
                <p className="text-xs text-slate-400">Hours saved / year</p>
                <p
                  data-testid="roi-hours"
                  className="font-mono tabular-nums text-2xl font-semibold text-white mt-2"
                >
                  {roi.annualHoursSaved.toLocaleString('en-IN')}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  ~{roi.monthlyHoursSaved} hrs / month
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#080B12] p-5">
                <p className="text-xs text-slate-400">Estimated value / year</p>
                <p
                  data-testid="roi-value"
                  className="font-mono tabular-nums text-2xl font-semibold text-emerald-400 mt-2"
                >
                  {formatINR(roi.annualCostSaved)}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">Time + fewer errors</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#080B12] p-5">
                <p className="text-xs text-slate-400">Month-end close</p>
                <p className="font-mono tabular-nums text-2xl font-semibold text-cyan-300 mt-2">
                  {roi.reconciliationSpeedup}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">Clean GSTR packs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
