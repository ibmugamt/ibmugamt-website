import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ChapterLogo } from './ChapterLogo';
import { CHAPTER } from '../data/communityData';
import { CARBON_PRODUCTIVE } from './CarbonMotion';
import type { ActivePage } from '../App';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Events', href: '#events' },
  { label: 'Team', href: '#team' },
  { label: 'Get Involved', href: '#involved' },
  { label: 'Links', href: '#links' },
];

interface HeaderProps {
  activePage?: ActivePage;
  onNavigatePage: (target: ActivePage, sectionHash?: string) => void;
}

export function Header({ onNavigatePage }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigatePage('home', href === '#top' ? undefined : href);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--cds-border-subtle)] bg-[var(--cds-bg)] text-[var(--cds-text-primary)]">
      <div className="mx-auto flex h-[var(--cds-header-height)] max-w-[1400px] items-stretch justify-between">
        <div className="flex items-stretch">
          <a
            href="#top"
            onClick={(e) => handleSectionClick(e, '#top')}
            className="flex items-center border-r border-[var(--cds-border-subtle)] px-4 transition-colors hover:bg-[var(--cds-layer-01)] sm:px-6"
            aria-label="IBM UG Amravati home"
          >
            <ChapterLogo />
          </a>

          <nav aria-label="Primary navigation" className="hidden items-stretch md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionClick(e, link.href)}
                className="flex items-center px-5 text-[13.5px] text-[var(--cds-text-secondary)] transition-colors hover:bg-[var(--cds-layer-01)] hover:text-[var(--cds-text-primary)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-stretch">
          <a
            href={CHAPTER.links.lumaCalendar}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-3 bg-[#0f62fe] px-6 text-[13.5px] font-medium text-white transition-colors hover:bg-[#0353e9] sm:flex"
          >
            <span>Join on Luma</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex w-14 cursor-pointer items-center justify-center border-l border-[var(--cds-border-subtle)] text-[var(--cds-text-primary)] hover:bg-[var(--cds-layer-01)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: CARBON_PRODUCTIVE }}
            className="overflow-hidden border-t border-[var(--cds-border-subtle)] bg-[var(--cds-bg)] md:hidden"
          >
            <nav aria-label="Mobile navigation" className="divide-y divide-[var(--cds-border-subtle)]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleSectionClick(e, link.href)}
                  className="flex items-center px-5 py-3.5 text-[15px] text-[var(--cds-text-primary)] hover:bg-[var(--cds-layer-01)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="grid grid-cols-1 border-t border-[var(--cds-border-subtle)] sm:grid-cols-2">
              <a
                href={CHAPTER.links.ibmCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-between bg-[#0f62fe] px-5 text-[14px] font-medium text-white"
              >
                <span>Join IBM Community</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={CHAPTER.links.lumaCalendar}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-between border-t border-[var(--cds-border-subtle)] bg-[var(--cds-layer-01)] px-5 text-[14px] font-medium text-[var(--cds-text-primary)] sm:border-l sm:border-t-0"
              >
                <span>Luma Events</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
