import { ArrowUpRight, Play } from 'lucide-react';
import { CHAPTER, LINKS } from '../data/communityData';
import { ChapterLogo } from './ChapterLogo';
import { SectionReveal } from './CarbonMotion';

const PRESENTATION_URL = `${import.meta.env.BASE_URL}presentation/`;

const SOCIAL_LINKS = [
  { label: 'Presentation Deck', href: PRESENTATION_URL },
  { label: 'IBM Community', href: CHAPTER.links.ibmCommunity },
  { label: 'Luma', href: CHAPTER.links.lumaCalendar },
  { label: 'LinkedIn', href: CHAPTER.links.linkedin },
  { label: 'GitHub', href: CHAPTER.links.github },
];

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  return (
    <footer id="links" className="bg-[#161616] text-white">
      {/* Useful links strip */}
      <div className="border-b border-[#393939]">
        <div className="site-container section-band">
          <SectionReveal>
            <h2 className="section-heading font-light text-white">
              Links &amp; resources
            </h2>
          </SectionReveal>

          <div className="mt-10 grid grid-cols-1 border-t border-[#393939] sm:grid-cols-2 lg:grid-cols-3">
            {LINKS.map((item, idx) => (
              <SectionReveal key={item.title} delay={idx * 0.04} className="h-full">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start justify-between gap-4 border-b border-[#393939] py-6 pr-6 transition-colors hover:bg-[#262626] sm:px-5"
                >
                  <div>
                    <h3 className="text-[17px] font-medium text-white group-hover:text-[#78a9ff]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#c6c6c6]">{item.description}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#8d8d8d] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#78a9ff]" />
                </a>
              </SectionReveal>
            ))}
          </div>

          {/* Embedded Conference Presentation Deck link */}
          <SectionReveal delay={0.18}>
            <a
              href={PRESENTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 flex flex-col justify-between gap-5 border border-[#393939] bg-[#262626] p-6 transition-colors hover:border-[#0f62fe] hover:bg-[#1f293d] sm:flex-row sm:items-center sm:px-7"
            >
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#78a9ff]">
                  Conference Stage Deck
                </p>
                <h3 className="mt-1.5 text-[18px] font-medium text-white group-hover:text-[#78a9ff]">
                  Interactive Intro Presentation
                </h3>
                <p className="mt-1 max-w-[60ch] text-[13.5px] text-[#c6c6c6]">
                  Animated chapter overview built for stage talks — step forward and backward
                  slide-by-slide, scrub the timeline, or launch fullscreen.
                </p>
              </div>
              <span className="inline-flex h-11 shrink-0 items-center gap-2.5 bg-[#0f62fe] px-5 text-[13.5px] font-medium text-white transition-colors group-hover:bg-[#0353e9]">
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Open Deck</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </SectionReveal>
        </div>
      </div>

      {/* Bottom footer bar — direct links */}
      <div className="site-container flex flex-col justify-between gap-6 py-10 md:flex-row md:items-center">
        <div>
          <ChapterLogo onDark />
          <p className="mt-3 text-[12.5px] text-[#a8a8a8]">
            Built and run by developers in {CHAPTER.location}. Independent group — not an official
            IBM corporate site.{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="cursor-pointer text-[#78a9ff] underline underline-offset-4 hover:text-[#a6c8ff]"
            >
              Privacy Policy
            </button>
          </p>
        </div>

        <nav aria-label="Chapter links" className="flex flex-wrap items-center gap-6">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#e0e0e0] transition-colors hover:text-[#78a9ff]"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#8d8d8d] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#78a9ff]" />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
