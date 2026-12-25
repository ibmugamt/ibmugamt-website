import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Handshake,
  Loader2,
  Mic,
  X,
} from 'lucide-react';
import {
  CHAPTER,
  INVOLVEMENT_OPTIONS,
  type InvolvementType,
} from '../data/communityData';
import { isSheetsConfigured, submitToSheet } from '../lib/analytics';
import { CARBON_ENTRANCE, SectionReveal } from './CarbonMotion';

const ICONS: Record<InvolvementType, typeof Mic> = {
  'Speak at an Event': Mic,
  'Support with a Venue': Building2,
  'Volunteer / Sponsor': Handshake,
};

const FORMAT_OPTIONS = [
  '20 min lightning talk',
  '45 min deep dive',
  'Hands-on workshop / live demo',
  'Panel discussion',
];

const EXPERIENCE_LEVELS = ['First-time speaker', 'Intermediate', 'Experienced speaker'];

const VOLUNTEER_ROLES = [
  'Event Check-in & Operations',
  'Photography & Videography',
  'Design & Social Media',
  'Technical / AV Moderation',
  'Refreshments / Badges / Swag Support',
];

export function GetInvolvedSection() {
  const [modalType, setModalType] = useState<InvolvementType | null>(null);

  // Shared fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [profileUrl, setProfileUrl] = useState('');
  const [organization, setOrganization] = useState('');
  const [notes, setNotes] = useState('');

  // Speaker fields
  const [topic, setTopic] = useState('');
  const [format, setFormat] = useState(FORMAT_OPTIONS[0]);
  const [experienceLevel, setExperienceLevel] = useState(EXPERIENCE_LEVELS[0]);
  const [summaryText, setSummaryText] = useState('');

  // Venue fields
  const [venueName, setVenueName] = useState('');
  const [address, setAddress] = useState('');
  const [capacity, setCapacity] = useState('');
  const [facilities, setFacilities] = useState('');

  // Volunteer fields
  const [role, setRole] = useState(VOLUNTEER_ROLES[0]);
  const [priorExperience, setPriorExperience] = useState('');

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fallbackSummary, setFallbackSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!modalType) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalType(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalType]);

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setProfileUrl('');
    setOrganization('');
    setNotes('');
    setTopic('');
    setFormat(FORMAT_OPTIONS[0]);
    setExperienceLevel(EXPERIENCE_LEVELS[0]);
    setSummaryText('');
    setVenueName('');
    setAddress('');
    setCapacity('');
    setFacilities('');
    setRole(VOLUNTEER_ROLES[0]);
    setPriorExperience('');
    setSubmitting(false);
    setSubmittedMsg(null);
    setErrorMsg(null);
    setFallbackSummary(null);
    setCopied(false);
  };

  const openModal = (type: InvolvementType) => {
    resetForm();
    setModalType(type);
  };

  const buildPayload = () => {
    const sourceUrl = window.location.href;
    if (modalType === 'Speak at an Event') {
      return {
        successCopy:
          'Your talk proposal has been received. Our organizing team will review it and get back to you soon.',
        data: {
          type: 'speaker',
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          profileUrl: profileUrl.trim(),
          organization: organization.trim(),
          topic: topic.trim(),
          format,
          experienceLevel,
          summary: summaryText.trim(),
          notes: notes.trim(),
          sourceUrl,
        },
      };
    }

    if (modalType === 'Support with a Venue') {
      return {
        successCopy:
          'Your venue details have been received. Our organizing team will review them and reach out to you soon.',
        data: {
          type: 'venue',
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          organization: organization.trim(),
          venueName: venueName.trim(),
          address: address.trim(),
          capacity: capacity.trim(),
          facilities: facilities.trim(),
          notes: notes.trim(),
          sourceUrl,
        },
      };
    }

    return {
      successCopy:
        'Your request to support the community has been received. Our organizing team will get back to you soon.',
      data: {
        type: 'volunteer',
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        profileUrl: profileUrl.trim(),
        role,
        experience: priorExperience.trim(),
        notes: notes.trim(),
        sourceUrl,
      },
    };
  };

  const buildReadableText = (data: Record<string, string | undefined>) =>
    Object.entries(data)
      .filter(([k, v]) => k !== 'sourceUrl' && v)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!modalType) return;

    setSubmitting(true);
    setErrorMsg(null);

    const { successCopy, data } = buildPayload();
    const readable = `IBM UG Amravati — ${modalType}\n${buildReadableText(data)}`;

    if (!isSheetsConfigured()) {
      setSubmitting(false);
      setFallbackSummary(readable);
      setErrorMsg(
        'Form submissions are temporarily unavailable. Copy your details below and message us on LinkedIn or IBM Community.'
      );
      return;
    }

    const result = await submitToSheet(data);
    setSubmitting(false);

    if (result.ok) {
      setSubmittedMsg(successCopy);
    } else {
      setFallbackSummary(readable);
      setErrorMsg(
        result.error || 'Could not submit right now. Copy your details below and message us directly.'
      );
    }
  };

  const handleCopy = async () => {
    if (!fallbackSummary) return;
    try {
      await navigator.clipboard.writeText(fallbackSummary);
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

      {/* Connected Google Sheets inquiry modal */}
      <AnimatePresence>
        {modalType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setModalType(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#161616]/70 p-4"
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
              className="max-h-[90vh] w-full max-w-[620px] overflow-y-auto border border-[#393939] bg-white text-[#161616]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#e0e0e0] p-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0f62fe]">
                    IBM UG Amravati
                  </p>
                  <h3
                    id="involved-modal-title"
                    className="mt-1 text-[22px] font-normal text-[#161616]"
                  >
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

              {submittedMsg ? (
                <div>
                  <div className="space-y-4 p-8 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#198038]" />
                    <h4 className="text-[20px] font-medium text-[#161616]">
                      Thank you, {name}!
                    </h4>
                    <p className="mx-auto max-w-[44ch] text-[14px] leading-[1.6] text-[#525252]">
                      {submittedMsg}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 border-t border-[#e0e0e0]">
                    <button
                      type="button"
                      onClick={() => setModalType(null)}
                      className="h-12 cursor-pointer bg-[#0f62fe] px-5 text-[14px] font-medium text-white hover:bg-[#0353e9]"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : fallbackSummary ? (
                <div>
                  <div className="space-y-4 p-6">
                    {errorMsg && (
                      <div className="flex items-start gap-2.5 border-l-2 border-[#da1e28] bg-[#fff1f1] p-3 text-[13px] text-[#525252]">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#da1e28]" />
                        <span>{errorMsg}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#0f62fe]">
                        Copy &amp; send directly
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex cursor-pointer items-center gap-1.5 border border-[#c6c6c6] px-3 py-1 font-mono text-[11px] text-[#161616] hover:border-[#0f62fe]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#198038]" />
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
                      {fallbackSummary}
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
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="space-y-4 p-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inv-name"
                          className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                        >
                          Full name *
                        </label>
                        <input
                          id="inv-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="inv-email"
                          className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                        >
                          Email address *
                        </label>
                        <input
                          id="inv-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inv-phone"
                          className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="inv-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                        />
                      </div>
                      {modalType === 'Support with a Venue' ? (
                        <div>
                          <label
                            htmlFor="inv-org"
                            className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                          >
                            Organization / LinkedIn
                          </label>
                          <input
                            id="inv-org"
                            type="text"
                            value={organization}
                            onChange={(e) => setOrganization(e.target.value)}
                            placeholder="Company or profile URL"
                            className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                          />
                        </div>
                      ) : (
                        <div>
                          <label
                            htmlFor="inv-profile"
                            className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                          >
                            {modalType === 'Speak at an Event'
                              ? 'LinkedIn / Profile URL'
                              : 'LinkedIn / GitHub URL'}
                          </label>
                          <input
                            id="inv-profile"
                            type="url"
                            value={profileUrl}
                            onChange={(e) => setProfileUrl(e.target.value)}
                            placeholder="https://linkedin.com/in/..."
                            className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                          />
                        </div>
                      )}
                    </div>

                    {modalType === 'Speak at an Event' && (
                      <>
                        <div>
                          <label
                            htmlFor="inv-org-speaker"
                            className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                          >
                            Company / Current Role
                          </label>
                          <input
                            id="inv-org-speaker"
                            type="text"
                            value={organization}
                            onChange={(e) => setOrganization(e.target.value)}
                            placeholder="e.g., Software Developer · Acme Tech"
                            className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="inv-topic"
                            className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                          >
                            Talk topic / title *
                          </label>
                          <input
                            id="inv-topic"
                            type="text"
                            required
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="e.g., Building Agentic Workflows with IBM Bob"
                            className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="inv-format"
                              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                            >
                              Session format
                            </label>
                            <select
                              id="inv-format"
                              value={format}
                              onChange={(e) => setFormat(e.target.value)}
                              className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                            >
                              {FORMAT_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label
                              htmlFor="inv-exp"
                              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                            >
                              Speaking experience
                            </label>
                            <select
                              id="inv-exp"
                              value={experienceLevel}
                              onChange={(e) => setExperienceLevel(e.target.value)}
                              className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                            >
                              {EXPERIENCE_LEVELS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="inv-summary"
                            className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                          >
                            Talk summary &amp; short bio *
                          </label>
                          <textarea
                            id="inv-summary"
                            required
                            rows={3}
                            value={summaryText}
                            onChange={(e) => setSummaryText(e.target.value)}
                            placeholder="What attendees will learn and a line about you..."
                            className="mt-1.5 w-full resize-none border-b border-[#8d8d8d] bg-[#f4f4f4] p-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                          />
                        </div>
                      </>
                    )}

                    {modalType === 'Support with a Venue' && (
                      <>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="inv-venue"
                              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                            >
                              Venue name *
                            </label>
                            <input
                              id="inv-venue"
                              type="text"
                              required
                              value={venueName}
                              onChange={(e) => setVenueName(e.target.value)}
                              placeholder="Hall, office, or space name"
                              className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="inv-capacity"
                              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                            >
                              Seating capacity *
                            </label>
                            <input
                              id="inv-capacity"
                              type="text"
                              required
                              value={capacity}
                              onChange={(e) => setCapacity(e.target.value)}
                              placeholder="e.g., 100 seats"
                              className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="inv-address"
                            className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                          >
                            Area / address in Amravati *
                          </label>
                          <input
                            id="inv-address"
                            type="text"
                            required
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="Area, landmark, Amravati"
                            className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="inv-facilities"
                            className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                          >
                            Facilities available
                          </label>
                          <input
                            id="inv-facilities"
                            type="text"
                            value={facilities}
                            onChange={(e) => setFacilities(e.target.value)}
                            placeholder="Projector, mic, Wi-Fi, AC, parking..."
                            className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                          />
                        </div>
                      </>
                    )}

                    {modalType === 'Volunteer / Sponsor' && (
                      <>
                        <div>
                          <label
                            htmlFor="inv-role"
                            className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                          >
                            Preferred role / support *
                          </label>
                          <select
                            id="inv-role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                          >
                            {VOLUNTEER_ROLES.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="inv-prior"
                            className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                          >
                            Prior experience / skills
                          </label>
                          <input
                            id="inv-prior"
                            type="text"
                            value={priorExperience}
                            onChange={(e) => setPriorExperience(e.target.value)}
                            placeholder="e.g., Managed event check-in, Canva, photography..."
                            className="mt-1.5 h-10 w-full border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                          />
                        </div>
                      </>
                    )}

                    <div>
                      <label
                        htmlFor="inv-notes"
                        className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#525252]"
                      >
                        Availability / additional notes
                      </label>
                      <textarea
                        id="inv-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Preferred dates, weekends, or anything else we should know..."
                        className="mt-1.5 w-full resize-none border-b border-[#8d8d8d] bg-[#f4f4f4] p-3 text-[14px] text-[#161616] focus:border-[#0f62fe] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 border-t border-[#e0e0e0]">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => setModalType(null)}
                      className="h-12 cursor-pointer bg-[#f4f4f4] px-5 text-left text-[14px] text-[#161616] hover:bg-[#e8e8e8] disabled:opacity-60"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-12 cursor-pointer items-center justify-between bg-[#0f62fe] px-5 text-left text-[14px] font-medium text-white hover:bg-[#0353e9] disabled:opacity-75"
                    >
                      <span>{submitting ? 'Submitting…' : 'Submit'}</span>
                      {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ArrowRight className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
