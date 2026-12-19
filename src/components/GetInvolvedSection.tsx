import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Building2, Check, Copy, Handshake, Mic, X } from 'lucide-react';
import {
  CHAPTER,
  INVOLVEMENT_OPTIONS,
  type InvolvementType,
} from '../data/communityData';
import { CARBON_ENTRANCE, SectionReveal } from './CarbonMotion';

const ICONS: Record<InvolvementType, typeof Mic> = {
  'Speak at an Event': Mic,
  'Support with a Venue': Building2,
  'Volunteer / Sponsor': Handshake,
};

export function GetInvolvedSection() {
  const [modalType, setModalType] = useState<InvolvementType | null>(null);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [orgOrSpace, setOrgOrSpace] = useState('');
  const [capacityOrFormat, setCapacityOrFormat] = useState('');
  const [notes, setNotes] = useState('');
  const [summary, setSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!modalType) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalType(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalType]);

  const openModal = (type: InvolvementType) => {
    setSummary(null);
    setCopied(false);
    setModalType(type);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!modalType) return;

    const lines = [
      `IBM UG Amravati — ${modalType}`,
      `Name: ${name.trim()}`,
      `Contact (Email / Phone / LinkedIn): ${contact.trim()}`,
      orgOrSpace.trim()
        ? `${modalType === 'Support with a Venue' ? 'Venue / Area' : 'Organization / Role'}: ${orgOrSpace.trim()}`
        : null,
      capacityOrFormat.trim()
        ? `${
            modalType === 'Support with a Venue'
              ? 'Seating Capacity & Facilities'
              : modalType === 'Speak at an Event'
                ? 'Talk Topic & Format'
                : 'Type of Support'
          }: ${capacityOrFormat.trim()}`
        : null,
      `Details: ${notes.trim()}`,
    ].filter(Boolean);

    setSummary(lines.join('\n'));
  };

  const handleCopy = async () => {
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section
      id="involved"
      className="section-band border-b border-[var(--cds-border-subtle)] bg-[var(--cds-bg)]"
    >
      <div className="site-container">
        <SectionReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="section-heading font-light text-[var(--cds-text-primary)]">
              Get involved
            </h2>
            <p className="mt-2 max-w-[60ch] text-[14.5px] text-[var(--cds-text-secondary)]">
              Meetups only happen because people pitch in. Whether you want to give a talk, share
              a space in Amravati, or lend a hand on event day — we’d love to hear from you.
            </p>
          </div>
          <a
            href={CHAPTER.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-[var(--cds-link)] hover:text-[var(--cds-link-hover)]"
          >
            <span>Message on LinkedIn</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-px bg-[var(--cds-border-subtle)] p-px lg:grid-cols-3">
          {INVOLVEMENT_OPTIONS.map((opt, idx) => {
            const Icon = ICONS[opt.id];
            return (
              <SectionReveal key={opt.id} delay={idx * 0.06} className="h-full">
                <div className="flex h-full flex-col bg-[var(--cds-layer-01)] p-6 transition-colors hover:bg-[var(--cds-layer-hover)] sm:p-7">
                  <div className="flex h-11 w-11 items-center justify-center bg-[#0f62fe] text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-6 text-[21px] font-normal text-[var(--cds-text-primary)]">
                    {opt.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--cds-text-secondary)]">
                    {opt.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[var(--cds-border-subtle)] pt-5">
                    {opt.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[var(--cds-text-primary)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cds-link)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <button
                      type="button"
                      onClick={() => openModal(opt.id)}
                      className="group flex h-11 w-full cursor-pointer items-center justify-between bg-[#161616] px-4 text-[13.5px] font-medium text-white transition-colors hover:bg-[#0f62fe]"
                    >
                      <span>{opt.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>

      {/* Simple clean inquiry modal */}
      <AnimatePresence>
        {modalType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setModalType(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#161616]/65 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="involved-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.24, ease: CARBON_ENTRANCE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-[580px] overflow-y-auto border border-[#393939] bg-white text-[#161616]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#e0e0e0] p-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0f62fe]">
                    IBM UG Amravati
                  </p>
                  <h3 id="involved-modal-title" className="mt-1 text-[22px] font-normal text-[#161616]">
                    {modalType}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  aria-label="Close modal"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#e0e0e0] text-[#161616] hover:bg-[#f4f4f4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {!summary ? (
                <form onSubmit={handleSubmit}>
                  <div className="space-y-4 p-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inv-name"
                          className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                        >
                          Your name *
                        </label>
                        <input
                          id="inv-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="inv-contact"
                          className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                        >
                          Email or LinkedIn *
                        </label>
                        <input
                          id="inv-contact"
                          type="text"
                          required
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inv-org"
                        className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                      >
                        {modalType === 'Support with a Venue'
                          ? 'Venue name & area in Amravati *'
                          : 'Company / Role (optional)'}
                      </label>
                      <input
                        id="inv-org"
                        type="text"
                        required={modalType === 'Support with a Venue'}
                        value={orgOrSpace}
                        onChange={(e) => setOrgOrSpace(e.target.value)}
                        placeholder={
                          modalType === 'Support with a Venue'
                            ? 'e.g., Seminar Hall, Camp Area, Amravati'
                            : 'e.g., Software Developer'
                        }
                        className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inv-topic"
                        className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                      >
                        {modalType === 'Support with a Venue'
                          ? 'Seating capacity & facilities *'
                          : modalType === 'Speak at an Event'
                            ? 'Talk topic & format *'
                            : 'How you’d like to help *'}
                      </label>
                      <input
                        id="inv-topic"
                        type="text"
                        required
                        value={capacityOrFormat}
                        onChange={(e) => setCapacityOrFormat(e.target.value)}
                        placeholder={
                          modalType === 'Support with a Venue'
                            ? 'e.g., 100 seats, projector, mic, Wi-Fi'
                            : modalType === 'Speak at an Event'
                              ? 'e.g., Building with IBM Bob (30 min demo)'
                              : 'e.g., Refreshments / photography / volunteering'
                        }
                        className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inv-notes"
                        className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                      >
                        Short message *
                      </label>
                      <textarea
                        id="inv-notes"
                        required
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share preferred dates, availability, or any extra details..."
                        className="mt-1.5 w-full resize-none border-b border-[#8d8d8d] bg-[#f4f4f4] p-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 border-t border-[#e0e0e0]">
                    <button
                      type="button"
                      onClick={() => setModalType(null)}
                      className="h-12 cursor-pointer bg-[#f4f4f4] px-5 text-left text-[14px] text-[#161616] hover:bg-[#e8e8e8]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="h-12 cursor-pointer bg-[#0f62fe] px-5 text-left text-[14px] font-medium text-white hover:bg-[#0353e9]"
                    >
                      Prepare message
                    </button>
                  </div>
                </form>
              ) : (
                <div>
                  <div className="space-y-4 p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#0f62fe]">
                        Message ready — send via LinkedIn or IBM Community
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex cursor-pointer items-center gap-1.5 border border-[#c6c6c6] px-3 py-1 font-mono text-[11px] text-[#161616] hover:border-[#0f62fe]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#24a148]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto whitespace-pre-wrap border border-[#e0e0e0] bg-[#f4f4f4] p-4 font-mono text-[12px] leading-[1.65] text-[#161616]">
                      {summary}
                    </pre>
                  </div>

                  <div className="grid grid-cols-1 border-t border-[#e0e0e0] sm:grid-cols-2">
                    <a
                      href={CHAPTER.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 items-center justify-between bg-[#0f62fe] px-5 text-[14px] font-medium text-white hover:bg-[#0353e9]"
                    >
                      <span>Open LinkedIn</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={CHAPTER.links.ibmCommunity}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 items-center justify-between border-t border-[#e0e0e0] bg-[#161616] px-5 text-[14px] font-medium text-white hover:bg-[#262626] sm:border-l sm:border-t-0"
                    >
                      <span>Open IBM Community</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

