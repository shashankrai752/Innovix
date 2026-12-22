import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { EMAIL_ADDRESS } from '../utils/billing';
import { BrandMark, EmailLink } from './BrandMark';

export function FaqAndCta() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="py-20 lg:py-28 border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <p className="text-xs font-medium tracking-[0.04em] text-indigo-300">
              Common Questions
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.65rem)] font-semibold tracking-[-0.03em] leading-[1.12] text-white">
              Straight answers before you switch.
            </h2>
          </div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;

              return (
                <div key={item.question}>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
                  >
                    <span className="text-[15px] sm:text-base font-medium text-white group-hover:text-indigo-200 transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-cyan-300' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-6 sm:pr-12 text-sm leading-relaxed text-slate-400">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* FAQ footer Email Us prompt */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-slate-400 text-center">
            <span>Have a specific industry workflow or GST requirement?</span>
            <EmailLink variant="ghost" size="sm" showArrow />
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-55 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(99,102,241,0.24) 0%, rgba(34,211,238,0.10) 42%, rgba(6,7,11,0) 74%)',
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/[0.12] bg-[#0C0F17]/90 backdrop-blur-md p-8 sm:p-12 lg:p-16 text-center space-y-6 shadow-[0_30px_90px_-30px_rgba(0,0,0,0.9)]">
            <p className="text-xs font-medium tracking-[0.04em] text-cyan-300">
              Start Your Custom Build
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.1rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-white max-w-2xl mx-auto">
              Tell us how your business bills today. We’ll architect what comes next.
            </h2>
            <p className="text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
              Send a quick note with your monthly invoice volume and workflow bottlenecks.
              No forms, no call centers — direct engineering response via email.
            </p>
            <div className="pt-2 flex flex-col items-center gap-3">
              <EmailLink size="lg" showArrow />
              <span className="font-mono text-xs text-slate-400 select-all">
                {EMAIL_ADDRESS}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-white/[0.08] bg-[#06070B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
            <BrandMark compact />
            <span className="hidden sm:inline text-slate-700" aria-hidden="true">
              ·
            </span>
            <p className="text-xs text-slate-500 text-center sm:text-left">
              AI-integrated billing &amp; workflow software for Indian MSMEs
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400"
          >
            <a href="#architecture" className="hover:text-white transition-colors">
              Architecture
            </a>
            <a href="#capabilities" className="hover:text-white transition-colors">
              Capabilities
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
          </nav>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} INNOVIX
          </p>
        </div>
      </footer>
    </>
  );
}
