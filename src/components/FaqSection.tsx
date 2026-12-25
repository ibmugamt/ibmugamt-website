import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { CHAPTER, FAQS } from '../data/communityData';
import { CARBON_PRODUCTIVE, SectionReveal } from './CarbonMotion';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section
      id="faq"
      className="section-band border-b border-[var(--cds-border-subtle)] bg-[var(--cds-layer-01)]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-4">
            <h2 className="section-heading font-light text-[var(--cds-text-primary)]">
              Common questions
            </h2>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--cds-text-secondary)]">
              Answers to the things people usually ask before joining, speaking, or supporting an
              event.
            </p>
            <a
              href={CHAPTER.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--cds-link)] hover:text-[var(--cds-link-hover)]"
            >
              <span>Still have a question? Ask on LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </SectionReveal>

          <SectionReveal delay={0.06} className="border-t border-[var(--cds-border-strong)] lg:col-span-8">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="border-b border-[var(--cds-border-subtle)]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-2 py-5 text-left transition-colors hover:bg-[var(--cds-layer-hover)]"
                  >
                    <span className="text-[16px] font-normal text-[var(--cds-text-primary)]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--cds-text-primary)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--cds-link)]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: CARBON_PRODUCTIVE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[66ch] px-2 pb-5 pr-8 text-[14.5px] leading-[1.65] text-[var(--cds-text-secondary)]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

