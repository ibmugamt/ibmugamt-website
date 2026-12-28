import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  Camera,
  Check,
  CheckCircle2,
  Database,
  FileCode2,
  MegaphoneOff,
  Plane,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { CHAPTER } from '../data/communityData';

interface SpeakerTermsPageProps {
  onBackHome: () => void;
  onNavigateSpeakers: () => void;
  onNavigatePrivacy: () => void;
}

const BRAND_SEGMENTS = ['#a56eff', '#0f62fe', '#82cfff', '#d02670'];

const CORE_RULES = [
  {
    accent: '#0f62fe',
    icon: Wallet,
    label: 'Unpaid Speaking',
    stat: 'No Fee',
    text: 'All talks and workshops are voluntary. No honorarium, stipend, or payment of any amount is provided.',
  },
  {
    accent: '#6929c4',
    icon: Plane,
    label: 'Travel & Stay',
    stat: 'Self-Funded',
    text: 'Flights, trains, local transit, hotels, and personal expenses are not funded or reimbursed.',
  },
  {
    accent: '#0072c3',
    icon: MegaphoneOff,
    label: 'Promotion',
    stat: 'Not Allowed',
    text: 'No sales pitches, company ads, recruitment drives, or personal/organizational promo plugs.',
  },
  {
    accent: '#9f1853',
    icon: Ban,
    label: 'Monetization',
    stat: 'Strictly Zero',
    text: 'No selling courses, mentorships, subscriptions, affiliate links, or commercial lead harvesting.',
  },
];

const PRIMARY_TERMS = [
  {
    num: '01',
    icon: Wallet,
    accent: '#0f62fe',
    title: 'Unpaid & Voluntary Participation',
    summary: 'Zero speaker fee, honorarium, or stipend.',
    body: 'Speaking at IBM User Group Amravati is strictly a voluntary community contribution. No speaker receives any monetary compensation, honorarium, appearance fee, commission, or stipend for delivering a talk, live demo, workshop, or panel session.',
  },
  {
    num: '02',
    icon: Plane,
    accent: '#6929c4',
    title: 'No Travel, Stay, or Expense Funding',
    summary: 'Speakers cover their own travel and logistics.',
    body: 'IBM User Group Amravati does not fund, sponsor, or reimburse any travel expenses (flights, trains, buses, fuel, parking, or local transit), hotel or stay accommodation, per-diems, or incidental costs. Standard on-venue event refreshments may be shared with all attendees when available.',
  },
  {
    num: '03',
    icon: MegaphoneOff,
    accent: '#0072c3',
    title: 'No Personal or Organizational Promotion',
    summary: 'Education and engineering first — never a pitch.',
    body: 'Every session must deliver genuine technical, educational, or engineering value. Personal self-promotion, company or agency sales pitches, product advertisements, paid coaching plugs, sponsored vendor marketing, and recruitment or hiring drives are strictly prohibited during talks, slides, demos, and Q&A.',
  },
  {
    num: '04',
    icon: Ban,
    accent: '#9f1853',
    title: 'No Monetization or Commercial Solicitation',
    summary: 'Attendee trust is never for sale.',
    body: 'Speakers may not monetize the audience in any direct or indirect form. This includes promoting paid courses, paid mentorship programs, paid communities, subscriptions, affiliate links, QR codes leading to paid offers, or collecting attendee phone numbers/emails for commercial marketing.',
  },
];

const SECONDARY_TERMS = [
  {
    num: '05',
    icon: FileCode2,
    accent: '#0f62fe',
    title: 'Original Content & Attribution',
    body: 'All slides, architecture diagrams, and live code demos must be your original work or properly credited public/open-source material. Do not share confidential, NDA-protected, or proprietary client/employer data without explicit permission.',
  },
  {
    num: '06',
    icon: Users,
    accent: '#6929c4',
    title: 'Free Access, Review & Conduct',
    body: 'Every chapter event stays free and open. Organizers may review outlines or slide decks beforehand and decline, reschedule, or stop any session that violates these non-commercial rules or our harassment-free Code of Conduct.',
  },
  {
    num: '07',
    icon: Camera,
    accent: '#0072c3',
    title: 'Event Photography & Recaps',
    body: 'If selected, your name, bio, talk title, and event photos or short recap clips may be shared on IBM UG Amravati channels (Luma, LinkedIn, IBM Community, and ibmugamt.tech) strictly to announce and document the session with attribution.',
  },
];

const ALLOWED_ITEMS = [
  'Live code demos, real debugging, and open-source GitHub repositories',
  'Honest architecture lessons, trade-offs, benchmarks, and post-mortems',
  'Brief 1-slide speaker intro (name, role, LinkedIn/GitHub handle)',
  'Free community resources, official docs, and public learning links',
  'Open technical Q&A focused on helping attendees build better software',
];

const NOT_ALLOWED_ITEMS = [
  'Paid courses, paid mentorships, bootcamps, or subscription upsells',
  'Company sales pitches, product demos disguised as ads, or client hunting',
  'QR codes linking to paid services, affiliate offers, or lead-gen forms',
  'Claims of speaker fees, sponsorships, or travel/stay reimbursement',
  'Recruitment drives, hiring pitches, or unauthorized proprietary content',
];

const DATA_ROWS = [
  {
    field: 'Name & Contact Info',
    reason: 'Identify you and coordinate talk scheduling & event-day check-in.',
    visibility: 'Organizers only',
  },
  {
    field: 'Profile URL & Role',
    reason: 'Verify technical background and credit you if selected.',
    visibility: 'Public only if selected',
  },
  {
    field: 'Talk Title, Abstract & Format',
    reason: 'Review relevance, balance the event agenda, and list approved talks on Luma.',
    visibility: 'Public only if selected',
  },
  {
    field: 'Short Speaker Bio',
    reason: 'Introduce you to attendees on event announcements and stage cards.',
    visibility: 'Public only if selected',
  },
  {
    field: 'AV / Technical Requirements',
    reason: 'Prepare HDMI, mic, projector, or Wi-Fi needs before your session.',
    visibility: 'Organizers only',
  },
  {
    field: 'Terms Acceptance & Timestamp',
    reason: 'Confirm explicit agreement to unpaid, non-funded, non-commercial rules.',
    visibility: 'Private compliance log',
  },
];

export function SpeakerTermsPage({
  onBackHome,
  onNavigateSpeakers,
  onNavigatePrivacy,
}: SpeakerTermsPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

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
            <span className="text-[#525252]">Speaker Terms &amp; Conditions</span>
          </div>

          <h1 className="mt-6 text-[38px] font-light leading-[1.08] tracking-[-0.03em] text-[#161616] sm:text-[52px]">
            Speaker Terms &amp; <span className="font-semibold text-[#0f62fe]">Conditions</span>
          </h1>

          <p className="mt-4 max-w-[68ch] text-[17.5px] font-light leading-[1.6] text-[#525252]">
            IBM User Group Amravati exists purely for honest engineering, open learning, and local
            developer growth. Every speaker agrees to these rules so our events remain free,
            unbiased, and trusted.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onNavigateSpeakers}
              className="inline-flex h-11 cursor-pointer items-center gap-2.5 bg-[#0f62fe] px-6 text-[13.5px] font-medium text-white transition-colors hover:bg-[#0353e9]"
            >
              <span>Submit a Proposal</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNavigatePrivacy}
              className="inline-flex h-11 cursor-pointer items-center border border-[#161616] bg-white px-5 text-[13.5px] font-medium text-[#161616] transition-colors hover:bg-[#161616] hover:text-white"
            >
              Privacy Policy
            </button>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6f6f6f] sm:ml-2">
              Effective Dec 2026 · {CHAPTER.location}
            </span>
          </div>
        </div>
      </section>

      {/* Band 2: Four Core Rules Strip */}
      <section className="border-b border-[#e0e0e0] bg-[#f4f4f4] py-12">
        <div className="site-container">
          <p className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            Core Non-Commercial Rules
          </p>

          <div className="grid grid-cols-1 gap-px bg-[#e0e0e0] p-px sm:grid-cols-2 lg:grid-cols-4">
            {CORE_RULES.map((rule) => {
              const Icon = rule.icon;
              return (
                <div
                  key={rule.label}
                  style={{ borderTopColor: rule.accent }}
                  className="border-t-[3px] bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <span
                      style={{ color: rule.accent }}
                      className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
                    >
                      {rule.label}
                    </span>
                    <Icon style={{ color: rule.accent }} className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-[26px] font-light tracking-[-0.02em] text-[#161616]">
                    {rule.stat}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#525252]">{rule.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 3: Terms 01 – 04 (2x2 Full-Width Grid) */}
      <section className="section-band border-b border-[#e0e0e0] bg-white">
        <div className="site-container">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            Mandatory Policy Clauses
          </p>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            Compensation, expenses &amp; non-promotion terms
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-px bg-[#e0e0e0] p-px md:grid-cols-2">
            {PRIMARY_TERMS.map((term) => {
              const Icon = term.icon;
              return (
                <article
                  key={term.num}
                  style={{ borderTopColor: term.accent }}
                  className="border-t-[3px] bg-white p-7 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span
                      style={{ color: term.accent }}
                      className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
                    >
                      Term {term.num}
                    </span>
                    <Icon style={{ color: term.accent }} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-[21px] font-medium leading-[1.28] text-[#161616]">
                    {term.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] font-medium text-[#0f62fe]">{term.summary}</p>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#525252]">{term.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 4: Welcome vs. Strictly Not Allowed */}
      <section className="section-band border-b border-[#e0e0e0] bg-[#f4f4f4]">
        <div className="site-container">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            Practical Stage Guidelines
          </p>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            What&apos;s welcome on stage vs. what&apos;s not allowed
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-[#a7f0ba] border-t-[3px] border-t-[#198038] bg-white p-7">
              <div className="flex items-center gap-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#198038]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Welcome on Stage</span>
              </div>
              <ul className="mt-5 space-y-3.5 text-[14px] leading-[1.55] text-[#161616]">
                {ALLOWED_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#198038]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#ffd7d9] border-t-[3px] border-t-[#da1e28] bg-white p-7">
              <div className="flex items-center gap-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#da1e28]">
                <Ban className="h-4 w-4" />
                <span>Strictly Not Allowed</span>
              </div>
              <ul className="mt-5 space-y-3.5 text-[14px] leading-[1.55] text-[#161616]">
                {NOT_ALLOWED_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-[#da1e28]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Band 5: Terms 05 – 07 (3-Column Full-Width Grid) */}
      <section className="section-band border-b border-[#e0e0e0] bg-white">
        <div className="site-container">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            Content, Conduct &amp; Media
          </p>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            Additional speaker responsibilities
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-px bg-[#e0e0e0] p-px lg:grid-cols-3">
            {SECONDARY_TERMS.map((term) => {
              const Icon = term.icon;
              return (
                <article key={term.num} className="bg-[#f4f4f4] p-7">
                  <div
                    style={{ backgroundColor: term.accent }}
                    className="flex h-10 w-10 items-center justify-center text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <p
                    style={{ color: term.accent }}
                    className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
                  >
                    Term {term.num}
                  </p>
                  <h3 className="mt-1.5 text-[19px] font-medium text-[#161616]">{term.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#525252]">{term.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 6: Full-Width Speaker Data Collection Table */}
      <section className="section-band border-b border-[#e0e0e0] bg-[#f4f4f4]">
        <div className="site-container">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            <Database className="h-4 w-4" />
            <span>Data Transparency</span>
          </div>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            Speaker details we collect &amp; how they are used
          </h2>

          <div className="mt-8 overflow-x-auto border border-[#e0e0e0] bg-white">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#e0e0e0] bg-[#f4f4f4] font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f6f6f]">
                  <th className="px-6 py-4 font-medium">Field</th>
                  <th className="px-6 py-4 font-medium">Purpose</th>
                  <th className="px-6 py-4 font-medium">Visibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e0e0e0]">
                {DATA_ROWS.map((row) => (
                  <tr key={row.field} className="hover:bg-[#f4f4f4]/60">
                    <td className="px-6 py-4 font-medium text-[#161616] whitespace-nowrap">
                      {row.field}
                    </td>
                    <td className="px-6 py-4 text-[#525252]">{row.reason}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="border border-[#d0e2ff] bg-[#edf5ff] px-2.5 py-1 font-mono text-[11px] text-[#0043ce]">
                        {row.visibility}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex items-center gap-2.5 border-l-2 border-[#198038] bg-white px-5 py-4 text-[13.5px] text-[#525252]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#198038]" />
            <span>
              All submissions are stored privately by the organizing team and never sold or shared
              for marketing. Read our full{' '}
              <button
                type="button"
                onClick={onNavigatePrivacy}
                className="cursor-pointer font-medium text-[#0f62fe] underline underline-offset-4 hover:text-[#0043ce]"
              >
                Privacy Policy
              </button>{' '}
              for removal requests.
            </span>
          </div>
        </div>
      </section>

      {/* Band 7: Bottom CTA Strip */}
      <section className="border-b border-[#e0e0e0] bg-[#edf5ff] py-12">
        <div className="site-container flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0043ce]">
              Ready to Share What You Built?
            </p>
            <h3 className="mt-1 text-[24px] font-light text-[#161616]">
              Submit your talk proposal to our organizing team.
            </h3>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <button
              type="button"
              onClick={onNavigateSpeakers}
              className="inline-flex h-11 cursor-pointer items-center gap-2 bg-[#0f62fe] px-6 text-[13.5px] font-medium text-white transition-colors hover:bg-[#0353e9]"
            >
              <span>Open Speaker Form</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex h-11 cursor-pointer items-center border border-[#161616] bg-white px-5 text-[13.5px] font-medium text-[#161616] transition-colors hover:bg-[#f4f4f4]"
            >
              Back to Home
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
