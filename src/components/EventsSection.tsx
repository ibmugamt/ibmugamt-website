import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Clock, MapPin } from 'lucide-react';
import { CHAPTER, EVENTS, type EventEntry, type EventStatus } from '../data/communityData';
import devConfImg from '../assets/dev-conf-2027.jpg';
import ibmBobImg from '../assets/ibm-bob.jpg';
import { CARBON_ENTRANCE, CARBON_PRODUCTIVE, SectionReveal } from './CarbonMotion';

type FilterTab = 'all' | EventStatus;

const IMAGES: Record<EventEntry['image'], string> = {
  'dev-conf': devConfImg,
  'ibm-bob': ibmBobImg,
};

const TABS: Array<{ id: FilterTab; label: string }> = [
  { id: 'all', label: 'All Events' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'past', label: 'Past Events' },
];

export function EventsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const upcomingCount = EVENTS.filter((e) => e.status === 'upcoming').length;
  const pastCount = EVENTS.filter((e) => e.status === 'past').length;

  const filtered =
    activeTab === 'all' ? EVENTS : EVENTS.filter((e) => e.status === activeTab);

  const countFor = (id: FilterTab) => {
    if (id === 'upcoming') return upcomingCount;
    if (id === 'past') return pastCount;
    return EVENTS.length;
  };

  return (
    <section
      id="events"
      className="section-band border-b border-[var(--cds-border-subtle)] bg-[var(--cds-bg)]"
    >
      <div className="site-container">
        <SectionReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="section-heading font-light text-[var(--cds-text-primary)]">
              Events &amp; sessions
            </h2>
            <p className="mt-2 text-[14.5px] text-[var(--cds-text-secondary)]">
              Grab your free seat, check the exact venue address, and follow the agenda on Luma.
            </p>
          </div>

          <a
            href={CHAPTER.links.lumaCalendar}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-[var(--cds-link)] hover:text-[var(--cds-link-hover)]"
          >
            <span>luma.com/ibmugamt</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </SectionReveal>

        {/* Underline Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter events by status"
          className="mt-8 flex overflow-x-auto border-b border-[var(--cds-border-subtle)]"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 cursor-pointer px-5 py-3 text-[14px] transition-colors ${
                  isActive
                    ? 'font-medium text-[var(--cds-text-primary)]'
                    : 'text-[var(--cds-text-secondary)] hover:bg-[var(--cds-layer-01)] hover:text-[var(--cds-text-primary)]'
                }`}
              >
                <span>{tab.label}</span>
                <span className="ml-2 font-mono text-[11px] text-[var(--cds-text-muted)]">
                  {countFor(tab.id)}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="events-status-tab"
                    transition={{ duration: 0.22, ease: CARBON_PRODUCTIVE }}
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-[#0f62fe]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Compact balanced cards — pure image on top, crisp details below */}
        <motion.div
          layout
          className={`mt-8 grid grid-cols-1 gap-6 ${
            filtered.length === 1 ? 'max-w-[460px]' : 'md:grid-cols-2 lg:max-w-[960px]'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((event) => {
              const isBob = event.image === 'ibm-bob';
              const isUpcoming = event.status === 'upcoming';
              return (
                <motion.article
                  key={event.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: CARBON_ENTRANCE }}
                  className="group flex h-full flex-col border border-[var(--cds-border-subtle)] bg-[var(--cds-layer-01)] transition-colors hover:border-[#0f62fe]"
                >
                  {/* Uniform image height — pure unedited image, zero overlays */}
                  <div
                    className={`h-[230px] w-full overflow-hidden border-b border-[var(--cds-border-subtle)] sm:h-[250px] ${
                      isBob
                        ? 'bg-gradient-to-b from-[#a5a3ca] via-[#c1c0dc] to-[#595860] py-2'
                        : 'bg-[#0b1f4d]'
                    }`}
                  >
                    <img
                      src={IMAGES[event.image]}
                      alt={event.imageAlt}
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        isBob ? 'object-contain' : 'object-cover'
                      }`}
                      loading="lazy"
                    />
                  </div>

                  {/* Compact structured details */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] ${
                          isUpcoming
                            ? 'bg-[#0f62fe] text-white'
                            : 'bg-[#161616] text-white'
                        }`}
                      >
                        {isUpcoming ? 'Upcoming' : 'Past'}
                      </span>
                      <span className="border border-[var(--cds-border-strong)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cds-text-secondary)]">
                        {event.priceLabel}
                      </span>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--cds-link)]">
                        {event.type}
                      </span>
                    </div>

                    <h3 className="mt-3 text-[19px] font-medium leading-[1.28] text-[var(--cds-text-primary)]">
                      {event.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-[var(--cds-text-secondary)]">
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--cds-text-primary)]">
                        <Calendar className="h-3.5 w-3.5 text-[var(--cds-link)]" />
                        {event.dateLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[var(--cds-link)]" />
                        {event.timeLabel}
                      </span>
                    </div>

                    <p className="mt-3 text-[13.5px] leading-[1.55] text-[var(--cds-text-secondary)]">
                      {event.description}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {event.topics.map((topic) => (
                        <span
                          key={topic}
                          className="border border-[var(--cds-border-subtle)] bg-white px-2 py-0.5 font-mono text-[10.5px] text-[var(--cds-text-secondary)]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    <p className="mt-3.5 inline-flex items-center gap-1.5 text-[12.5px] text-[var(--cds-text-muted)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--cds-link)]" />
                      <span>{event.location}</span>
                    </p>
                  </div>

                  {/* Flush full-width action bar */}
                  <a
                    href={event.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-auto flex h-11 w-full items-center justify-between border-t border-[var(--cds-border-subtle)] px-5 text-[13.5px] font-medium transition-colors ${
                      isUpcoming
                        ? 'bg-[#0f62fe] text-white hover:bg-[#0353e9]'
                        : 'bg-white text-[var(--cds-text-primary)] hover:bg-[#161616] hover:text-white'
                    }`}
                  >
                    <span>{event.linkLabel}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
