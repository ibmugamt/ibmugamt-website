import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Check, Clock, Expand, MapPin, X } from 'lucide-react';
import {
  CHAPTER,
  EVENTS,
  PAST_EVENT_MOMENTS,
  type EventEntry,
  type EventStatus,
  type PastMoment,
} from '../data/communityData';
import devConfImg from '../assets/dev-conf-2027.jpg';
import techConnectImg from '../assets/ibm-tech-connect.jpg';
import { CARBON_ENTRANCE, CARBON_PRODUCTIVE, SectionReveal } from './CarbonMotion';

type FilterTab = 'all' | EventStatus;

const IMAGES: Record<EventEntry['image'], string> = {
  'dev-conf': devConfImg,
  'tech-connect': techConnectImg,
};

const TABS: Array<{ id: FilterTab; label: string }> = [
  { id: 'all', label: 'All Events' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'past', label: 'Past Events' },
];

export function EventsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [selectedMoment, setSelectedMoment] = useState<PastMoment | null>(null);

  useEffect(() => {
    if (!selectedMoment) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMoment(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedMoment]);

  const upcomingCount = EVENTS.filter((e) => e.status === 'upcoming').length;
  const pastCount = EVENTS.filter((e) => e.status === 'past').length;

  const filtered =
    activeTab === 'all' ? EVENTS : EVENTS.filter((e) => e.status === activeTab);

  const countFor = (id: FilterTab) => {
    if (id === 'upcoming') return upcomingCount;
    if (id === 'past') return pastCount;
    return EVENTS.length;
  };

  const pastRecap = EVENTS.find((e) => e.status === 'past');
  const showPastGallery = activeTab !== 'upcoming' && PAST_EVENT_MOMENTS.length > 0;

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
                  <div className="h-[230px] w-full overflow-hidden border-b border-[var(--cds-border-subtle)] bg-[#0b1f4d] sm:h-[250px]">
                    <img
                      src={IMAGES[event.image]}
                      alt={event.imageAlt}
                      style={{ objectPosition: event.imagePosition ?? '50% 50%' }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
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

        {/* Past Event Moments Gallery + Session Recap */}
        {showPastGallery && (
          <SectionReveal delay={0.08} className="mt-14 border-t border-[var(--cds-border-subtle)] pt-10">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--cds-link)]">
                  From Past Events
                </p>
                <h3 className="mt-1 text-[22px] font-light text-[var(--cds-text-primary)]">
                  Photos &amp; session recap
                </h3>
              </div>
              <p className="text-[13px] text-[var(--cds-text-muted)]">
                Click any photo to view full size.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PAST_EVENT_MOMENTS.map((moment) => {
                const isContain = moment.fit === 'contain';
                return (
                  <button
                    key={moment.id}
                    type="button"
                    onClick={() => setSelectedMoment(moment)}
                    className="group flex h-full cursor-pointer flex-col border border-[var(--cds-border-subtle)] bg-[var(--cds-layer-01)] text-left transition-colors hover:border-[#0f62fe]"
                  >
                    {/* Pure unedited image — zero text overlaid */}
                    <div
                      className={`h-[240px] w-full overflow-hidden border-b border-[var(--cds-border-subtle)] ${
                        isContain
                          ? 'bg-gradient-to-b from-[#a5a3ca] via-[#c1c0dc] to-[#595860] py-2'
                          : 'bg-[#161616]'
                      }`}
                    >
                      <img
                        src={moment.image}
                        alt={moment.imageAlt}
                        style={{ objectPosition: moment.objectPosition ?? '50% 50%' }}
                        className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                          isContain ? 'object-contain' : 'object-cover'
                        }`}
                        loading="lazy"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.08em]">
                        <span className="text-[var(--cds-link)]">{moment.eventTitle}</span>
                        <span className="text-[var(--cds-text-muted)]">{moment.dateLabel}</span>
                      </div>
                      <p className="mt-2 text-[13.5px] leading-[1.5] text-[var(--cds-text-secondary)]">
                        {moment.caption}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--cds-text-primary)] group-hover:text-[var(--cds-link)]">
                        <Expand className="h-3.5 w-3.5" />
                        <span>View full photo</span>
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Session Recap card completing the balanced 3-column grid */}
              {pastRecap && (
                <div className="flex h-full flex-col border border-[var(--cds-border-subtle)] bg-[#161616] text-white md:col-span-2 lg:col-span-1">
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#78a9ff]">
                      Session Recap · {pastRecap.dateLabel}
                    </p>
                    <h4 className="mt-2 text-[20px] font-light leading-[1.28] text-white">
                      {pastRecap.title}
                    </h4>
                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#c6c6c6]">
                      Hosted by {pastRecap.host}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#393939] pt-5">
                      {pastRecap.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#e0e0e0]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#78a9ff]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={pastRecap.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-11 w-full items-center justify-between border-t border-[#393939] bg-[#262626] px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#0f62fe]"
                  >
                    <span>See event page on Luma</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              )}
            </div>
          </SectionReveal>
        )}
      </div>

      {/* Full-size uncropped photo lightbox */}
      <AnimatePresence>
        {selectedMoment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedMoment(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#161616]/85 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedMoment.imageAlt}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: CARBON_ENTRANCE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[760px] overflow-hidden border border-[#393939] bg-white text-[#161616]"
            >
              <div className="flex max-h-[72vh] items-center justify-center bg-[#161616]">
                <img
                  src={selectedMoment.image}
                  alt={selectedMoment.imageAlt}
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="flex items-start justify-between gap-4 border-t border-[#e0e0e0] p-4 sm:p-5">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#0f62fe]">
                    {selectedMoment.eventTitle} · {selectedMoment.dateLabel}
                  </p>
                  <p className="mt-1 text-[14px] text-[#525252]">{selectedMoment.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMoment(null)}
                  aria-label="Close photo"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-[#e0e0e0] text-[#161616] transition-colors hover:bg-[#161616] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
