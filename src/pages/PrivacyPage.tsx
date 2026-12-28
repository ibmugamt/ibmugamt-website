import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Database,
  EyeOff,
  Lock,
  ShieldCheck,
  Trash2,
  XCircle,
} from 'lucide-react';
import { CHAPTER } from '../data/communityData';
import {
  getConsent,
  logVisitWithConsent,
  saveConsent,
  type ConsentChoice,
} from '../lib/analytics';

interface PrivacyPageProps {
  onBackHome: () => void;
  onNavigateSpeakers: () => void;
  onNavigateSpeakerTerms: () => void;
  onConsentChange?: (choice: ConsentChoice) => void;
}

const BRAND_SEGMENTS = ['#a56eff', '#0f62fe', '#82cfff', '#d02670'];

const PRINCIPLES = [
  {
    accent: '#0f62fe',
    icon: ShieldCheck,
    title: 'Opt-In Only',
    stat: 'Zero Default Tracking',
    text: 'Nothing is logged or stored unless you explicitly click Accept & Continue on our consent banner or below.',
  },
  {
    accent: '#6929c4',
    icon: EyeOff,
    title: 'Minimal Metadata',
    stat: 'No IP Addresses',
    text: 'We never log IP addresses, set advertising cookies, fingerprint hardware, or track you across other sites.',
  },
  {
    accent: '#9f1853',
    icon: Lock,
    title: 'Community Use Only',
    stat: 'Never Sold',
    text: 'Form details are accessed solely by active IBM UG Amravati organizers to plan and run free local events.',
  },
];

const ANALYTICS_FIELDS = [
  {
    field: 'Anonymous Visitor ID',
    detail: 'Random browser-generated UUID stored only in localStorage if you accept.',
    purpose: 'Count unique visits',
  },
  {
    field: 'Referral Platform & UTM Tags',
    detail: 'Channel that brought you here (LinkedIn, WhatsApp, Luma, Direct) and campaign tags.',
    purpose: 'Understand discovery',
  },
  {
    field: 'Landing Path',
    detail: 'The page route opened inside ibmugamt.tech.',
    purpose: 'Measure page interest',
  },
  {
    field: 'Device, OS & Browser',
    detail: 'High-level category (Desktop/Mobile/Tablet), OS family, and browser name.',
    purpose: 'Optimize compatibility',
  },
  {
    field: 'Screen Size, Language & Timezone',
    detail: 'Viewport resolution, browser language code, and local timezone string.',
    purpose: 'Improve responsiveness',
  },
  {
    field: 'Consent Timestamp',
    detail: 'ISO timestamp recording when you opted in to analytics.',
    purpose: 'Consent audit trail',
  },
];

const FORM_COLLECTIONS = [
  {
    accent: '#0f62fe',
    tab: 'Speakers',
    fields:
      'Full name, email, phone/WhatsApp, LinkedIn/GitHub URL, organization/role, talk title, format, experience level, abstract, short bio, AV needs, availability, and Terms acceptance timestamp.',
    purpose: 'Reviewing talk proposals, coordinating event lineups, and communicating with speakers.',
  },
  {
    accent: '#6929c4',
    tab: 'Venue Partners',
    fields:
      'Contact name, email, phone, organization/LinkedIn, venue name, area/address in Amravati, seating capacity, available AV/Wi-Fi facilities, and availability notes.',
    purpose: 'Evaluating and coordinating free meetup and conference venues in Amravati.',
  },
  {
    accent: '#9f1853',
    tab: 'Volunteers & Support',
    fields:
      'Name, email, phone, LinkedIn/GitHub URL, preferred event-day role, prior experience, and availability notes.',
    purpose: 'Coordinating on-ground volunteers, photography/AV help, or community refreshments.',
  },
];

export function PrivacyPage({
  onBackHome,
  onNavigateSpeakers,
  onNavigateSpeakerTerms,
  onConsentChange,
}: PrivacyPageProps) {
  const [choice, setChoice] = useState<ConsentChoice>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const existing = getConsent();
    if (existing) {
      setChoice(existing.choice);
    }
  }, []);

  const handleAccept = () => {
    const record = saveConsent('accepted');
    setChoice('accepted');
    onConsentChange?.('accepted');
    setStatusMessage('Preferences saved: Opt-in analytics enabled.');
    void logVisitWithConsent(record.timestamp);
  };

  const handleDecline = () => {
    saveConsent('declined');
    setChoice('declined');
    onConsentChange?.('declined');
    setStatusMessage('Preferences saved: Analytics disabled and anonymous visitor ID cleared.');
  };

  return (
    <div className="bg-[var(--cds-bg)] text-[var(--cds-text-primary)]">
      {/* 4-color IBM UG brand bar */}
      <div aria-hidden="true" className="grid h-[3px] w-full grid-cols-4">
        {BRAND_SEGMENTS.map((color) => (
          <span key={color} style={{ backgroundColor: color }} className="block h-full w-full" />
        ))}
      </div>

      {/* Band 1: Full-width Editorial Hero */}
      <section className="cds-grid-lines border-b border-[var(--cds-border-subtle)] bg-white py-14 sm:py-16">
        <div className="site-container">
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
            <span className="text-[#525252]">Privacy Policy</span>
          </div>

          <h1 className="mt-6 text-[38px] font-light leading-[1.08] tracking-[-0.03em] text-[#161616] sm:text-[52px]">
            Privacy Policy &amp; <span className="font-semibold text-[#0f62fe]">Data Preferences</span>
          </h1>

          <p className="mt-4 max-w-[68ch] text-[17.5px] font-light leading-[1.6] text-[#525252]">
            IBM User Group Amravati is an independent, community-led developer group. We operate on
            consent-first analytics, collect only what is needed to run free local events, and
            never sell or monetize your personal data.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onNavigateSpeakerTerms}
              className="inline-flex h-11 cursor-pointer items-center gap-2 border border-[#161616] bg-white px-5 text-[13.5px] font-medium text-[#161616] transition-colors hover:bg-[#161616] hover:text-white"
            >
              <span>Speaker Terms &amp; Conditions</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNavigateSpeakers}
              className="inline-flex h-11 cursor-pointer items-center gap-2 border border-[#e0e0e0] bg-[#f4f4f4] px-5 text-[13.5px] font-medium text-[#161616] transition-colors hover:border-[#0f62fe] hover:text-[#0f62fe]"
            >
              <span>Speaker Form</span>
            </button>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6f6f6f] sm:ml-2">
              Last Updated Dec 2026 · {CHAPTER.location}
            </span>
          </div>
        </div>
      </section>

      {/* Band 2: Full-width Live Consent Control Bar */}
      <section className="border-b border-[#e0e0e0] bg-[#edf5ff] py-8">
        <div className="site-container flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0043ce]">
              Your Live Analytics Control
            </p>
            <p className="mt-1 text-[20px] font-medium text-[#161616]">
              Current status:{' '}
              <span className="text-[#0f62fe]">
                {choice === 'accepted'
                  ? 'Accepted (Opt-in Analytics Active)'
                  : choice === 'declined'
                    ? 'Declined (Zero Analytics Tracked)'
                    : 'Not Selected Yet'}
              </span>
            </p>
            {statusMessage && (
              <p className="mt-1.5 text-[13px] font-medium text-[#0043ce]">{statusMessage}</p>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <button
              type="button"
              onClick={handleDecline}
              className="inline-flex h-11 cursor-pointer items-center gap-2 border border-[#161616] bg-white px-5 text-[13.5px] font-medium text-[#161616] transition-colors hover:bg-[#161616] hover:text-white"
            >
              <XCircle className="h-4 w-4" />
              <span>Decline Tracking</span>
            </button>
            <button
              type="button"
              onClick={handleAccept}
              className="inline-flex h-11 cursor-pointer items-center gap-2 bg-[#0f62fe] px-6 text-[13.5px] font-medium text-white transition-colors hover:bg-[#0353e9]"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Accept &amp; Continue</span>
            </button>
          </div>
        </div>
      </section>

      {/* Band 3: 3-Column Privacy Principles */}
      <section className="border-b border-[#e0e0e0] bg-[#f4f4f4] py-12">
        <div className="site-container">
          <p className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            Our Privacy Commitments
          </p>

          <div className="grid grid-cols-1 gap-px bg-[#e0e0e0] p-px lg:grid-cols-3">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  style={{ borderTopColor: item.accent }}
                  className="border-t-[3px] bg-white p-7"
                >
                  <div className="flex items-center justify-between">
                    <span
                      style={{ color: item.accent }}
                      className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
                    >
                      {item.title}
                    </span>
                    <Icon style={{ color: item.accent }} className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-[25px] font-light tracking-[-0.02em] text-[#161616]">
                    {item.stat}
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#525252]">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 4: Opt-In Analytics Table */}
      <section className="section-band border-b border-[#e0e0e0] bg-white">
        <div className="site-container">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            <Database className="h-4 w-4" />
            <span>01 / Opt-In Visitor Analytics</span>
          </div>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            What we record only after you opt in
          </h2>
          <p className="mt-2 max-w-[66ch] text-[14.5px] leading-[1.6] text-[#525252]">
            If you click <strong>Decline Tracking</strong>, none of the fields below are generated
            or sent. When accepted, a single anonymous visit record is logged per browser session.
          </p>

          <div className="mt-8 overflow-x-auto border border-[#e0e0e0]">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#e0e0e0] bg-[#f4f4f4] font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f6f6f]">
                  <th className="px-6 py-4 font-medium">Data Point</th>
                  <th className="px-6 py-4 font-medium">What Is Stored</th>
                  <th className="px-6 py-4 font-medium">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e0e0e0] bg-white">
                {ANALYTICS_FIELDS.map((row) => (
                  <tr key={row.field} className="hover:bg-[#f4f4f4]/60">
                    <td className="px-6 py-4 font-medium text-[#161616] whitespace-nowrap">
                      {row.field}
                    </td>
                    <td className="px-6 py-4 text-[#525252]">{row.detail}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="border border-[#d0e2ff] bg-[#edf5ff] px-2.5 py-1 font-mono text-[11px] text-[#0043ce]">
                        {row.purpose}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 border-l-2 border-[#198038] bg-[#f4f4f4] px-5 py-4 text-[13.5px] leading-[1.6] text-[#161616]">
            <strong>What we never collect:</strong> IP addresses, cross-site advertising cookies,
            hardware serial numbers, payment details, or private browsing history.
          </div>
        </div>
      </section>

      {/* Band 5: Community Form Collections (3-Column Grid) */}
      <section className="section-band border-b border-[#e0e0e0] bg-[#f4f4f4]">
        <div className="site-container">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            02 / Community Forms
          </p>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            Information you voluntarily submit
          </h2>
          <p className="mt-2 max-w-[66ch] text-[14.5px] leading-[1.6] text-[#525252]">
            Form submissions are stored privately in the organizing team&apos;s Google Workspace
            spreadsheet and used only by active chapter organizers.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-px bg-[#e0e0e0] p-px lg:grid-cols-3">
            {FORM_COLLECTIONS.map((col) => (
              <article
                key={col.tab}
                style={{ borderTopColor: col.accent }}
                className="flex flex-col border-t-[3px] bg-white p-7"
              >
                <h3
                  style={{ color: col.accent }}
                  className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em]"
                >
                  {col.tab}
                </h3>
                <p className="mt-4 text-[14px] leading-[1.65] text-[#161616]">
                  <strong>Collected fields:</strong> {col.fields}
                </p>
                <p className="mt-3 text-[13.5px] leading-[1.6] text-[#525252]">
                  <strong>Purpose:</strong> {col.purpose}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Band 6: Retention, External Links & Deletion */}
      <section className="section-band border-b border-[#e0e0e0] bg-white">
        <div className="site-container">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            <Trash2 className="h-4 w-4" />
            <span>03 / Retention, External Platforms &amp; Your Rights</span>
          </div>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            Deletion requests &amp; disclaimers
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-px bg-[#e0e0e0] p-px md:grid-cols-3">
            <div className="bg-[#f4f4f4] p-7">
              <h3 className="text-[17px] font-medium text-[#161616]">External Platforms</h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#525252]">
                RSVPs and announcements link to Luma, IBM Community, LinkedIn, and GitHub. When you
                visit those services, their own privacy policies apply.
              </p>
            </div>
            <div className="bg-[#f4f4f4] p-7">
              <h3 className="text-[17px] font-medium text-[#161616]">Data Removal Rights</h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#525252]">
                Request a copy, correction, or deletion of any submitted contact or speaker record
                at any time by messaging the organizing team directly.
              </p>
            </div>
            <div className="bg-[#f4f4f4] p-7">
              <h3 className="text-[17px] font-medium text-[#161616]">Independent Chapter</h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#525252]">
                IBM User Group Amravati is an independent, community-led group. This website is not
                an official IBM Corporation data controller or corporate portal.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={CHAPTER.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 bg-[#161616] px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#0f62fe]"
            >
              <span>Message Organizers on LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={CHAPTER.links.ibmCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 border border-[#161616] bg-white px-5 text-[13.5px] font-medium text-[#161616] transition-colors hover:bg-[#f4f4f4]"
            >
              <span>IBM Community Chapter</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex h-11 cursor-pointer items-center border border-[#e0e0e0] bg-[#f4f4f4] px-5 text-[13.5px] font-medium text-[#161616] transition-colors hover:border-[#0f62fe] hover:text-[#0f62fe]"
            >
              Back to Home
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
