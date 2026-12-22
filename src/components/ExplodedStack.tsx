import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Check, Layers, Maximize2, Minimize2 } from 'lucide-react';
import { STACK_LAYERS, type StackLayer } from '../data/content';

const ACCENT_STYLES: Record<
  StackLayer['accent'],
  { border: string; activeBorder: string; glow: string; text: string; bar: string }
> = {
  cyan: {
    border: 'rgba(34, 211, 238, 0.25)',
    activeBorder: 'rgba(34, 211, 238, 0.78)',
    glow: '0 24px 60px -18px rgba(34, 211, 238, 0.34)',
    text: 'text-cyan-300',
    bar: 'from-cyan-400 to-indigo-400',
  },
  indigo: {
    border: 'rgba(99, 102, 241, 0.28)',
    activeBorder: 'rgba(99, 102, 241, 0.85)',
    glow: '0 24px 60px -18px rgba(99, 102, 241, 0.42)',
    text: 'text-indigo-300',
    bar: 'from-indigo-400 to-violet-400',
  },
  emerald: {
    border: 'rgba(16, 185, 129, 0.25)',
    activeBorder: 'rgba(16, 185, 129, 0.8)',
    glow: '0 24px 60px -18px rgba(16, 185, 129, 0.34)',
    text: 'text-emerald-300',
    bar: 'from-emerald-400 to-cyan-400',
  },
  violet: {
    border: 'rgba(139, 92, 246, 0.28)',
    activeBorder: 'rgba(139, 92, 246, 0.85)',
    glow: '0 24px 60px -18px rgba(139, 92, 246, 0.4)',
    text: 'text-violet-300',
    bar: 'from-violet-400 to-indigo-400',
  },
};

export function ExplodedStack() {
  const [explodeRatio, setExplodeRatio] = useState<number>(85);
  const [selectedId, setSelectedId] = useState<string>(STACK_LAYERS[0].id);
  const [stageTilt, setStageTilt] = useState({ rx: 52, rz: -34 });
  const prefersReduced = useReducedMotion();

  const selectedLayer = STACK_LAYERS.find((l) => l.id === selectedId) ?? STACK_LAYERS[0];
  const isExploded = explodeRatio > 30;

  const handleToggleExplode = () => {
    setExplodeRatio((prev) => (prev > 30 ? 8 : 85));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setStageTilt({
      rx: Math.max(44, Math.min(60, 52 - ny * 10)),
      rz: Math.max(-44, Math.min(-24, -34 + nx * 12)),
    });
  };

  const handlePointerLeave = () => setStageTilt({ rx: 52, rz: -34 });

  // Vertical spacing per plane in CSS 3D space (in px)
  const zStep = 14 + (explodeRatio / 100) * 62;
  const yStagger = (explodeRatio / 100) * 10;

  return (
    <section
      id="architecture"
      className="relative py-20 lg:py-28 border-b border-white/[0.06] overflow-hidden"
    >
      {/* Subtle radial glow behind exploded stack */}
      <div
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[540px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(99,102,241,0.16) 0%, rgba(34,211,238,0.06) 45%, rgba(6,7,11,0) 74%)',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 blueprint-dots opacity-50 pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header + explode controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.04em] text-indigo-300">
              System Architecture
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.12] text-white">
              Four tightly coupled layers, engineered as one engine.
            </h2>
            <p className="text-base text-slate-400 leading-relaxed">
              Separate the stack to inspect how AI bill capture, GST invoicing, multi-godown
              stock, and cashflow sync pass verified data in real time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#0C0F17] border border-white/[0.08]">
              <label
                htmlFor="explode-slider"
                className="text-xs font-medium text-slate-300 whitespace-nowrap"
              >
                Layer depth
              </label>
              <input
                id="explode-slider"
                type="range"
                min={0}
                max={100}
                value={explodeRatio}
                onChange={(e) => setExplodeRatio(Number(e.target.value))}
                className="innovix-range w-24 sm:w-32"
              />
              <span className="font-mono tabular-nums text-xs text-slate-400 w-9 text-right">
                {explodeRatio}%
              </span>
            </div>

            <button
              type="button"
              onClick={handleToggleExplode}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-white bg-[#111623] border border-white/12 hover:border-indigo-400/50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {isExploded ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
                  <span>Assemble Stack</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-indigo-300" aria-hidden="true" />
                  <span>Explode Stack</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main interactive 2-column architecture stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Pure HTML/CSS 3D Isometric Exploded Stage */}
          <div
            data-testid="exploded-stage"
            data-exploded={isExploded ? 'true' : 'false'}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="lg:col-span-7 relative rounded-2xl border border-white/[0.08] bg-[#080A11]/95 h-[400px] sm:h-[510px] lg:h-[560px] flex items-center justify-center overflow-hidden perspective-stage"
          >
            {/* Subtle base coordinate grid SVG */}
            <svg
              className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
              aria-hidden="true"
            >
              <line
                x1="50%"
                y1="10%"
                x2="50%"
                y2="90%"
                stroke="url(#axisBeam)"
                strokeWidth="1"
                strokeDasharray="4 6"
                className={isExploded ? 'animate-dash-flow' : ''}
              />
              <defs>
                <linearGradient id="axisBeam" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#6366F1" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>

            {/* Layer selector helper caption (quiet bottom-left) */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] text-slate-400 pointer-events-none">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
                <span>Click any plane to inspect</span>
              </span>
              <span className="font-mono tabular-nums text-slate-500">
                Active: Layer {selectedLayer.index}
              </span>
            </div>

            {/* 3D Isometric Container (scaled down neatly on mobile) */}
            <div className="scale-[0.68] sm:scale-[0.88] lg:scale-[0.98] preserve-3d flex items-center justify-center">
              <div
                className="relative w-[350px] h-[202px] preserve-3d"
                style={{
                  transform: `rotateX(${stageTilt.rx}deg) rotateZ(${stageTilt.rz}deg) translateY(${
                    isExploded ? 22 : 0
                  }px)`,
                  transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {/* Render bottom layer (04) first to top layer (01) last */}
                {[...STACK_LAYERS].reverse().map((layer, revIdx) => {
                  const visualIndex = revIdx; // 0 = bottom (layer 04), 3 = top (layer 01)
                  const isSelected = layer.id === selectedId;
                  const styleSet = ACCENT_STYLES[layer.accent];
                  const zOffset = (visualIndex - 1.5) * zStep + (isSelected ? 18 : 0);
                  const shiftY = (1.5 - visualIndex) * yStagger;

                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedId(layer.id)}
                      aria-label={`Inspect layer ${layer.index}: ${layer.title}`}
                      aria-pressed={isSelected}
                      style={{
                        transform: `translateZ(${zOffset}px) translateY(${shiftY}px)`,
                        borderColor: isSelected ? styleSet.activeBorder : styleSet.border,
                        boxShadow: isSelected
                          ? styleSet.glow
                          : '0 16px 32px -18px rgba(0, 0, 0, 0.92)',
                        background: isSelected
                          ? 'linear-gradient(160deg, #13192B 0%, #0D111C 100%)'
                          : 'linear-gradient(160deg, #0E121D 0%, #090C14 100%)',
                        transition:
                          'transform 420ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease, box-shadow 200ms ease',
                      }}
                      className="absolute inset-0 w-full h-full rounded-2xl border p-4 text-left flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      {/* Top gradient edge strip */}
                      <div
                        className={`absolute inset-x-0 top-0 h-[2px] rounded-t-2xl bg-gradient-to-r ${styleSet.bar}`}
                        style={{ opacity: isSelected ? 1 : 0.4 }}
                        aria-hidden="true"
                      />

                      {/* Simulated plane header */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span
                            className={`font-mono tabular-nums text-[11px] font-semibold ${styleSet.text}`}
                          >
                            {layer.index}
                          </span>
                          <p
                            className={`text-[13px] font-semibold leading-tight mt-0.5 ${
                              isSelected ? 'text-white' : 'text-slate-300'
                            }`}
                          >
                            {layer.title}
                          </p>
                        </div>
                        <span className="font-mono tabular-nums text-[11px] text-slate-300 bg-white/[0.06] px-2 py-0.5 rounded shrink-0">
                          {layer.metricValue}
                        </span>
                      </div>

                      {/* Architectural mini UI schematic rows */}
                      <div className="space-y-1.5 mt-1">
                        {layer.previewRows.map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.05]"
                          >
                            <span className="text-[10px] text-slate-400">{row.label}</span>
                            <span
                              className={`font-mono tabular-nums text-[10px] font-medium ${
                                row.tone === 'emerald'
                                  ? 'text-emerald-400'
                                  : row.tone === 'cyan'
                                  ? 'text-cyan-300'
                                  : row.tone === 'indigo'
                                  ? 'text-indigo-300'
                                  : 'text-slate-300'
                              }`}
                            >
                              {row.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Corner alignment marks */}
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                        <span>{layer.id}</span>
                        <span className={isSelected ? styleSet.text : ''}>
                          {isSelected ? 'Active' : 'Inspect'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Interactive Layer Selector & Detail Panel */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Compact selector list */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5" role="tablist" aria-label="Architecture layers">
              {STACK_LAYERS.map((layer) => {
                const active = layer.id === selectedId;
                const styleSet = ACCENT_STYLES[layer.accent];
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(layer.id)}
                    className={`p-3 rounded-xl border text-left transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      active
                        ? 'bg-[#121728] border-indigo-400/60 text-white'
                        : 'bg-[#0C0F17] border-white/[0.08] text-slate-400 hover:text-slate-200 hover:border-white/20'
                    }`}
                  >
                    <span className={`font-mono tabular-nums text-[11px] font-semibold ${active ? styleSet.text : 'text-slate-500'}`}>
                      {layer.index}
                    </span>
                    <p className="text-xs font-medium mt-0.5 leading-snug whitespace-nowrap truncate">
                      {layer.shortTitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active layer detail card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedLayer.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="obsidian-card obsidian-card-glow rounded-2xl p-6 sm:p-7 space-y-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`font-mono tabular-nums text-xs font-semibold ${ACCENT_STYLES[selectedLayer.accent].text}`}>
                      Layer {selectedLayer.index}
                    </p>
                    <h3 className="text-xl font-semibold text-white mt-1 tracking-tight">
                      {selectedLayer.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">{selectedLayer.subtitle}</p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">
                  {selectedLayer.summary}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {selectedLayer.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${ACCENT_STYLES[selectedLayer.accent].text}`}
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-white/[0.08] flex items-baseline justify-between gap-4">
                  <span className="text-xs text-slate-400">{selectedLayer.metricLabel}</span>
                  <span className="font-mono tabular-nums text-2xl font-semibold text-white">
                    {selectedLayer.metricValue}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
