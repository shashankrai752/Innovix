import { PROOF_STORIES, WORKFLOW_COMPARISON } from '../data/content';

export function ImpactSection() {
  return (
    <section className="py-20 lg:py-28 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Before vs After comparison */}
        <div>
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-medium tracking-[0.04em] text-emerald-300">
              Operational Shift
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.12] text-white">
              Replace spreadsheet friction with predictable automation.
            </h2>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0C0F17] overflow-hidden">
            <div className="hidden md:grid grid-cols-12 px-6 py-3.5 border-b border-white/[0.08] text-xs font-medium text-slate-400 bg-[#090C13]">
              <div className="col-span-3">Workflow</div>
              <div className="col-span-4">Manual Tools &amp; Spreadsheets</div>
              <div className="col-span-5 text-emerald-300">With INNOVIX</div>
            </div>

            <div className="divide-y divide-white/[0.06]">
              {WORKFLOW_COMPARISON.map((row) => (
                <div
                  key={row.area}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-5 sm:px-6 py-5 items-start"
                >
                  <div className="md:col-span-3">
                    <p className="text-sm font-semibold text-white">{row.area}</p>
                  </div>
                  <div className="md:col-span-4">
                    <p className="md:hidden text-[11px] font-medium text-slate-500 mb-1">
                      Before
                    </p>
                    <p className="text-sm text-slate-400 leading-relaxed">{row.before}</p>
                  </div>
                  <div className="md:col-span-5">
                    <p className="md:hidden text-[11px] font-medium text-emerald-400 mb-1">
                      With INNOVIX
                    </p>
                    <p className="text-sm text-slate-100 leading-relaxed">{row.after}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Attributable MSME Proof Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROOF_STORIES.map((story) => (
            <figure
              key={story.name}
              className="obsidian-card rounded-2xl p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div>
                  <p className="font-mono tabular-nums text-2xl font-semibold text-white tracking-tight">
                    {story.metric}
                  </p>
                  <p className="text-xs text-cyan-300/90 mt-0.5">{story.metricLabel}</p>
                </div>
                <blockquote className="text-sm leading-relaxed text-slate-300">
                  “{story.quote}”
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-white/[0.07]">
                <p className="text-sm font-semibold text-white">{story.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {story.role} · {story.company}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
