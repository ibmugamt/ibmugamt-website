import { CHAPTER, FOCUS_AREAS } from '../data/communityData';
import { HairlineRule, SectionReveal } from './CarbonMotion';

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-band border-b border-[var(--cds-border-subtle)] bg-[var(--cds-layer-01)]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-4">
            <h2 className="section-heading font-light text-[var(--cds-text-primary)]">
              What we’re about
            </h2>
          </SectionReveal>

          <div className="lg:col-span-8">
            <SectionReveal delay={0.06}>
              <p className="max-w-[62ch] text-[18px] font-light leading-[1.65] text-[var(--cds-text-primary)]">
                {CHAPTER.about}
              </p>
            </SectionReveal>

            <HairlineRule className="my-10" delay={0.12} />

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {FOCUS_AREAS.map((area, idx) => (
                <SectionReveal key={area.title} delay={0.1 + idx * 0.06}>
                  <h3 className="text-[16px] font-medium text-[var(--cds-text-primary)]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--cds-text-secondary)]">
                    {area.description}
                  </p>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
