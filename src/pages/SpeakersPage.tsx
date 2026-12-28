import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mic,
} from 'lucide-react';
import { CHAPTER } from '../data/communityData';
import { CustomSelect } from '../components/CustomSelect';
import { isSheetsConfigured, submitToSheet } from '../lib/analytics';

interface SpeakersPageProps {
  onBackHome: () => void;
  onNavigatePrivacy: () => void;
  onNavigateSpeakerTerms: () => void;
}

const BRAND_SEGMENTS = ['#a56eff', '#0f62fe', '#82cfff', '#d02670'];

const INPUT_CLASS =
  'mt-1.5 h-11 w-full border-b-2 border-[#8d8d8d] bg-[#f4f4f4] px-3.5 text-[14px] text-[#161616] placeholder-[#8d8d8d] transition-colors hover:border-[#161616] hover:bg-[#ebebeb] focus:border-[#0f62fe] focus:bg-[#edf5ff]/55 focus:outline-none';

const TEXTAREA_CLASS =
  'mt-1.5 w-full resize-none border-b-2 border-[#8d8d8d] bg-[#f4f4f4] p-3.5 text-[14px] leading-[1.55] text-[#161616] placeholder-[#8d8d8d] transition-colors hover:border-[#161616] hover:bg-[#ebebeb] focus:border-[#0f62fe] focus:bg-[#edf5ff]/55 focus:outline-none';

const LABEL_CLASS =
  'block font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#525252]';

const FORMAT_OPTIONS = [
  '20 min lightning talk',
  '45 min deep dive',
  'Hands-on workshop / live demo',
  'Panel discussion',
];

const EXPERIENCE_LEVELS = [
  'First-time speaker',
  'Intermediate',
  'Experienced speaker',
];

export function SpeakersPage({
  onBackHome,
  onNavigatePrivacy,
  onNavigateSpeakerTerms,
}: SpeakersPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [profileUrl, setProfileUrl] = useState('');
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState('');
  const [format, setFormat] = useState(FORMAT_OPTIONS[0]);
  const [experienceLevel, setExperienceLevel] = useState(EXPERIENCE_LEVELS[0]);
  const [summaryText, setSummaryText] = useState('');
  const [bio, setBio] = useState('');
  const [avRequirements, setAvRequirements] = useState('');
  const [notes, setNotes] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fallbackSummary, setFallbackSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setProfileUrl('');
    setOrganization('');
    setTopic('');
    setFormat(FORMAT_OPTIONS[0]);
    setExperienceLevel(EXPERIENCE_LEVELS[0]);
    setSummaryText('');
    setBio('');
    setAvRequirements('');
    setNotes('');
    setTermsAccepted(false);
    setSubmitting(false);
    setSubmittedMsg(null);
    setErrorMsg(null);
    setFallbackSummary(null);
    setCopied(false);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!termsAccepted) {
      setErrorMsg(
        'Please agree to the Speaker Terms & Conditions and Privacy Policy before submitting.'
      );
      return;
    }

    setSubmitting(true);
    const termsTimestamp = new Date().toISOString();

    const data: Record<string, string | undefined> = {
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
      bio: bio.trim(),
      avRequirements: avRequirements.trim(),
      notes: notes.trim(),
      termsAccepted: 'Yes',
      termsAcceptedAt: termsTimestamp,
      sourceUrl: window.location.href,
    };

    const readable = `IBM UG Amravati — Speaker Proposal\n${Object.entries(data)
      .filter(([k, v]) => k !== 'sourceUrl' && v)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n')}`;

    if (!isSheetsConfigured()) {
      setSubmitting(false);
      setFallbackSummary(readable);
      setErrorMsg(
        'Online form storage is currently unconfigured. Copy your proposal below and message our organizing team on LinkedIn or IBM Community.'
      );
      return;
    }

    const result = await submitToSheet(data);
    setSubmitting(false);

    if (result.ok) {
      setSubmittedMsg(
        'Your speaker proposal has been received. Our organizing team will review your session and follow up with you directly.'
      );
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
    <div className="bg-[var(--cds-bg)] text-[var(--cds-text-primary)]">
      {/* Crisp 4-color IBM UG brand rule */}
      <div aria-hidden="true" className="grid h-[3px] w-full grid-cols-4">
        {BRAND_SEGMENTS.map((color) => (
          <span key={color} style={{ backgroundColor: color }} className="block h-full w-full" />
        ))}
      </div>

      {/* Compact Clean Header */}
      <section className="cds-grid-lines border-b border-[var(--cds-border-subtle)] bg-white py-14 sm:py-16">
        <div className="site-container max-w-[820px]">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.12em]">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex cursor-pointer items-center gap-1.5 text-[#0f62fe] hover:text-[#0043ce]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Home</span>
            </button>
            <span className="text-[#c6c6c6]">/</span>
            <span className="text-[#525252]">Call for Speakers</span>
          </div>

          <h1 className="mt-6 text-[38px] font-light leading-[1.08] tracking-[-0.03em] text-[#161616] sm:text-[48px]">
            Submit a <span className="font-semibold text-[#0f62fe]">Speaker Proposal</span>
          </h1>

          <p className="mt-4 max-w-[60ch] text-[17px] font-light leading-[1.6] text-[#525252]">
            Share your speaker details and session idea below. Please review our{' '}
            <button
              type="button"
              onClick={onNavigateSpeakerTerms}
              className="cursor-pointer font-medium text-[#0f62fe] underline underline-offset-4 hover:text-[#0043ce]"
            >
              Speaker Terms &amp; Conditions
            </button>{' '}
            and{' '}
            <button
              type="button"
              onClick={onNavigatePrivacy}
              className="cursor-pointer font-medium text-[#0f62fe] underline underline-offset-4 hover:text-[#0043ce]"
            >
              Privacy Policy
            </button>{' '}
            before submitting.
          </p>
        </div>
      </section>

      {/* Clean Focused Speaker Submission Form */}
      <section className="section-band border-b border-[var(--cds-border-subtle)] bg-[var(--cds-layer-01)]">
        <div className="site-container max-w-[820px]">
          <div className="border border-[var(--cds-border-subtle)] bg-white">
            <div className="flex items-center justify-between border-b border-[#e0e0e0] px-6 py-5 sm:px-8">
              <div>
                <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#0f62fe]">
                  Speaker Details
                </p>
                <h2 className="mt-1 text-[22px] font-light text-[#161616]">
                  Talk, live demo, or workshop submission
                </h2>
              </div>
              <div className="flex h-10 w-10 items-center justify-center bg-[#0f62fe] text-white">
                <Mic className="h-5 w-5" />
              </div>
            </div>

            {submittedMsg ? (
              <div className="p-8 text-center sm:p-10">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#198038]" />
                <h3 className="mt-4 text-[22px] font-medium text-[#161616]">
                  Thank you, {name}!
                </h3>
                <p className="mx-auto mt-2 max-w-[48ch] text-[14.5px] leading-[1.6] text-[#525252]">
                  {submittedMsg}
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="h-11 cursor-pointer bg-[#0f62fe] px-6 text-[13.5px] font-medium text-white hover:bg-[#0353e9]"
                  >
                    Submit Another Proposal
                  </button>
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="h-11 cursor-pointer border border-[#161616] bg-white px-6 text-[13.5px] font-medium text-[#161616] hover:bg-[#f4f4f4]"
                  >
                    Return to Home
                  </button>
                </div>
              </div>
            ) : fallbackSummary ? (
              <div className="space-y-4 p-6 sm:p-8">
                {errorMsg && (
                  <div className="flex items-start gap-2.5 border-l-2 border-[#da1e28] bg-[#fff1f1] p-3.5 text-[13px] text-[#525252]">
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

                <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                  <a
                    href={CHAPTER.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center justify-between bg-[#0f62fe] px-5 text-[13.5px] font-medium text-white hover:bg-[#0353e9]"
                  >
                    <span>Open LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setFallbackSummary(null)}
                    className="h-11 cursor-pointer border border-[#161616] bg-white px-5 text-[13.5px] font-medium text-[#161616] hover:bg-[#f4f4f4]"
                  >
                    Edit Proposal
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7 p-6 sm:p-8">
                {errorMsg && (
                  <div className="flex items-start gap-2.5 border-l-2 border-[#da1e28] bg-[#fff1f1] p-3.5 text-[13px] text-[#525252]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#da1e28]" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Group 1: Speaker Contact */}
                <div className="space-y-4">
                  <p className="border-b border-[#e8e8e8] pb-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#0f62fe]">
                    01 / Speaker Contact &amp; Profile
                  </p>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sp-name" className={LABEL_CLASS}>
                        Full name *
                      </label>
                      <input
                        id="sp-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="sp-email" className={LABEL_CLASS}>
                        Email address *
                      </label>
                      <input
                        id="sp-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sp-phone" className={LABEL_CLASS}>
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="sp-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="sp-profile" className={LABEL_CLASS}>
                        LinkedIn / GitHub / Portfolio URL
                      </label>
                      <input
                        id="sp-profile"
                        type="url"
                        value={profileUrl}
                        onChange={(e) => setProfileUrl(e.target.value)}
                        placeholder="https://linkedin.com/in/..."
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="sp-org" className={LABEL_CLASS}>
                      Company / College / Current Role
                    </label>
                    <input
                      id="sp-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g., Software Developer · Company or Student"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                {/* Group 2: Session Details */}
                <div className="space-y-4">
                  <p className="border-b border-[#e8e8e8] pb-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#0f62fe]">
                    02 / Session Details
                  </p>

                  <div>
                    <label htmlFor="sp-topic" className={LABEL_CLASS}>
                      Talk title / topic *
                    </label>
                    <input
                      id="sp-topic"
                      type="text"
                      required
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder="e.g., Building Agentic Workflows with IBM Bob"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <CustomSelect
                      id="sp-format"
                      label="Session format"
                      required
                      value={format}
                      options={FORMAT_OPTIONS}
                      onChange={setFormat}
                    />
                    <CustomSelect
                      id="sp-exp"
                      label="Speaking experience"
                      required
                      value={experienceLevel}
                      options={EXPERIENCE_LEVELS}
                      onChange={setExperienceLevel}
                    />
                  </div>

                  <div>
                    <label htmlFor="sp-summary" className={LABEL_CLASS}>
                      Session abstract / key takeaways *
                    </label>
                    <textarea
                      id="sp-summary"
                      required
                      rows={4}
                      value={summaryText}
                      onChange={(e) => setSummaryText(e.target.value)}
                      placeholder="What attendees will learn, what live code/demo you plan to show, and key takeaways..."
                      className={TEXTAREA_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor="sp-bio" className={LABEL_CLASS}>
                      Short speaker bio *
                    </label>
                    <textarea
                      id="sp-bio"
                      required
                      rows={2}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="2–3 lines introducing your background and what you build..."
                      className={TEXTAREA_CLASS}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sp-av" className={LABEL_CLASS}>
                        Technical / AV requirements
                      </label>
                      <input
                        id="sp-av"
                        type="text"
                        value={avRequirements}
                        onChange={(e) => setAvRequirements(e.target.value)}
                        placeholder="HDMI, Wi-Fi for live demo, mic..."
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="sp-notes" className={LABEL_CLASS}>
                        Preferred dates / additional notes
                      </label>
                      <input
                        id="sp-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Weekends, upcoming meetup..."
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>

                {/* Compact Agreement Checkbox linking out to dedicated Policy Pages */}
                <div className="border border-[#e0e0e0] bg-[#f4f4f4] p-4">
                  <label
                    htmlFor="sp-terms-checkbox"
                    className="flex cursor-pointer items-start gap-3"
                  >
                    <input
                      id="sp-terms-checkbox"
                      type="checkbox"
                      required
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#0f62fe]"
                    />
                    <span className="text-[13.5px] leading-[1.6] text-[#161616]">
                      I have read and agree to the{' '}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateSpeakerTerms();
                        }}
                        className="cursor-pointer font-medium text-[#0f62fe] underline underline-offset-4 hover:text-[#0043ce]"
                      >
                        Speaker Terms &amp; Conditions
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigatePrivacy();
                        }}
                        className="cursor-pointer font-medium text-[#0f62fe] underline underline-offset-4 hover:text-[#0043ce]"
                      >
                        Privacy Policy
                      </button>
                      .
                    </span>
                  </label>
                </div>

                {/* Submit Bar */}
                <div className="flex flex-col gap-3 border-t border-[#e0e0e0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={onNavigateSpeakerTerms}
                    className="cursor-pointer text-left text-[12.5px] font-medium text-[#525252] underline underline-offset-4 hover:text-[#0f62fe]"
                  >
                    Read full Speaker Terms &amp; Policy →
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-12 cursor-pointer items-center justify-center gap-3 bg-[#0f62fe] px-7 text-[14px] font-medium text-white transition-colors hover:bg-[#0353e9] disabled:opacity-70"
                  >
                    <span>{submitting ? 'Submitting…' : 'Submit Proposal'}</span>
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
