import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { LEADERS } from '../data/communityData';
import { SectionReveal } from './CarbonMotion';

export function LeadershipSection() {
  return (
    <section
      id="team"
      className="section-band border-b border-[var(--cds-border-subtle)] bg-[var(--cds-layer-01)]"
    >
      <div className="site-container">
        <SectionReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="section-heading font-light text-[var(--cds-text-primary)]">
              Meet the team
            </h2>
            <p className="mt-2 max-w-[54ch] text-[14.5px] text-[var(--cds-text-secondary)]">
              The folks putting meetups together, handling logistics, and sharing what they build.
            </p>
          </div>

          <a
            href="#involved"
            className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-[var(--cds-link)] hover:text-[var(--cds-link-hover)]"
          >
            <span>Want to pitch in?</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-px bg-[var(--cds-border-subtle)] p-px sm:grid-cols-2 lg:grid-cols-4">
          {LEADERS.map((leader, idx) => (
            <SectionReveal key={leader.id} delay={idx * 0.06} className="h-full">
              <article className="group flex h-full flex-col bg-[var(--cds-layer-02)] transition-colors hover:bg-[var(--cds-layer-hover)]">
                {/* Uniform portrait height across all organizer cards */}
                <div
                  style={{ backgroundColor: leader.avatarUrl ? '#e0e0e0' : leader.color }}
                  className="relative flex h-[300px] w-full items-center justify-center overflow-hidden sm:h-[310px]"
                >
                  {leader.avatarUrl ? (
                    <img
                      src={leader.avatarUrl}
                      alt={leader.name}
                      style={{
                        objectPosition: leader.objectPosition ?? '50% 20%',
                        transformOrigin: leader.objectPosition ?? '50% 20%',
                        transform: leader.imageScale ? `scale(${leader.imageScale})` : undefined,
                      }}
                      className="h-full w-full object-cover transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <>
                      <div
                        aria-hidden="true"
                        className="cds-grid-lines pointer-events-none absolute inset-0 opacity-30"
                      />
                      <span className="relative z-10 font-mono text-[44px] font-light tracking-[-0.04em] text-white">
                        {leader.initials}
                      </span>
                    </>
                  )}
                </div>

                {/* Card text */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--cds-link)]">
                    {leader.role}
                  </p>
                  <h3 className="mt-1.5 text-[19px] font-medium text-[var(--cds-text-primary)]">
                    {leader.name}
                  </h3>
                  {leader.subtitle && (
                    <p className="mt-1 text-[13.5px] leading-[1.45] text-[var(--cds-text-secondary)]">
                      {leader.subtitle}
                    </p>
                  )}
                </div>

                {/* Full-width flush bottom LinkedIn & GitHub boxes */}
                <div className="mt-auto grid grid-cols-2 gap-px border-t border-[var(--cds-border-subtle)] bg-[var(--cds-border-subtle)]">
                  <a
                    href={leader.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${leader.name} on LinkedIn`}
                    className="flex h-12 items-center justify-center gap-2 bg-[var(--cds-layer-02)] text-[13.5px] font-medium text-[var(--cds-text-primary)] transition-colors hover:bg-[#0f62fe] hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={leader.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${leader.name} on GitHub`}
                    className="flex h-12 items-center justify-center gap-2 bg-[var(--cds-layer-02)] text-[13.5px] font-medium text-[var(--cds-text-primary)] transition-colors hover:bg-[#161616] hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
