import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  Database,
  MegaphoneOff,
  ShieldCheck,
  Users,
  Wallet,
  Wifi,
  X,
} from 'lucide-react';
import { CHAPTER } from '../data/communityData';

interface VenueTermsPageProps {
  onBackHome: () => void;
  onNavigatePrivacy: () => void;
}

const BRAND_SEGMENTS = ['#a56eff', '#0f62fe', '#82cfff', '#d02670'];

const CORE_RULES = [
  {
    accent: '#0f62fe',
    icon: Wallet,
    label: 'Venue Support',
    stat: 'No Rental Fee',
    text: 'Spaces are offered as community support. IBM UG Amravati does not pay commercial venue rent or booking fees.',
  },
  {
    accent: '#6929c4',
    icon: Building2,
    label: 'Attendee Entry',
    stat: '100% Free',
    text: 'Events held at partner venues must remain free and open to registered community attendees.',
  },
  {
    accent: '#0072c3',
    icon: MegaphoneOff,
    label: 'Sales & Lead-Gen',
    stat: 'Not Allowed',
    text: 'No mandatory product pitches, forced attendee signups, or commercial lead harvesting.',
  },
  {
    accent: '#9f1853',
    icon: Wifi,
    label: 'Readiness',
    stat: 'Safe & Equipped',
    text: 'Basic seating, projector/screen, mic, Wi-Fi, drinking water, and safe access for guests.',
  },
];

const PRIMARY_TERMS = [
  {
    num: '01',
    icon: Wallet,
    accent: '#0f62fe',
    title: 'Voluntary Space Contribution (No Venue Fee)',
    summary: 'Zero commercial rent, commission, or payout.',
    body: 'Offering a hall, auditorium, coworking floor, or campus room to IBM User Group Amravati is strictly a voluntary community partnership. The chapter does not pay venue rental fees, deposit charges, commissions, or host stipends unless explicitly agreed in writing.',
  },
  {
    num: '02',
    icon: Building2,
    accent: '#6929c4',
    title: 'Free & Open Community Access',
    summary: 'No paid tickets, gate fees, or paid upgrades.',
    body: 'Every meetup, workshop, or conference hosted at a partner venue must stay free to attend. Venue hosts may not charge attendees entry fees, parking markups, mandatory purchases, or paid membership upgrades as a condition to enter.',
  },
  {
    num: '03',
    icon: MegaphoneOff,
    accent: '#0072c3',
    title: 'No Aggressive Promotion or Lead Capture',
    summary: 'Genuine hospitality — never a captive sales audience.',
    body: 'Venue partners receive fair thank-you credit on Luma, event posters, and opening remarks. However, hosts may not demand keynote sales slots, require attendees to share phone numbers/emails for marketing, or run unsolicited promotional campaigns during the session.',
  },
  {
    num: '04',
    icon: Ban,
    accent: '#9f1853',
    title: 'No Monetization of Community Attendees',
    summary: 'Zero paid upsells, recruitment traps, or data sharing.',
    body: 'Attendee RSVP lists and check-in records remain strictly private to IBM User Group Amravati organizers and are never handed over to venue partners for cold outreach, paid courses, product marketing, or commercial monetization.',
  },
];

const SECONDARY_TERMS = [
  {
    num: '05',
    icon: Wifi,
    accent: '#0f62fe',
    title: 'Safety, Access & AV Readiness',
    body: 'Venues agree to provide a clean, safe, properly ventilated room with working exits, basic power/extension access, projector/display, microphone (for larger rooms), and reliable internet when promised for live demos.',
  },
  {
    num: '06',
    icon: Users,
    accent: '#6929c4',
    title: 'Schedule Reliability & Advance Notice',
    body: 'If a confirmed date needs to move or be canceled due to unexpected circumstances, venue contacts agree to notify the organizing team as early as possible so attendees can be updated promptly via Luma.',
  },
  {
    num: '07',
    icon: Camera,
    accent: '#0072c3',
    title: 'Attribution & Event Photography',
    body: 'With host approval, IBM UG Amravati may share event recap photos and list the venue name and logo on Luma, LinkedIn, IBM Community, and ibmugamt.tech purely as a community partner thank-you.',
  },
];

const ALLOWED_ITEMS = [
  'Venue Partner thank-you credit on Luma, event slides, and social recaps',
  'Brief 1–2 minute welcome note covering exits, Wi-Fi, and house rules',
  'Respectful brand logo display in standard venue signage already on site',
  'Sharing free community opportunities or open campus/coworking info',
];

const NOT_ALLOWED_ITEMS = [
  'Charging attendees entry fees or mandatory food/service purchases',
  'Exporting or requesting attendee contact lists for marketing/sales',
  'Replacing technical sessions with company sales or recruitment pitches',
  'Canceling confirmed rooms last minute without communicating promptly',
];

const DATA_ROWS = [
  {
    field: 'Contact Name, Email & Phone',
    reason: 'Coordinate site visits, confirmation, and event-day room access.',
    visibility: 'Organizers only',
  },
  {
    field: 'Organization / LinkedIn',
    reason: 'Verify host affiliation and credit partner accurately if confirmed.',
    visibility: 'Public only if confirmed',
  },
  {
    field: 'Venue Name & Address',
    reason: 'Confirm location in Amravati and publish directions to RSVPed guests.',
    visibility: 'Public on Luma if confirmed',
  },
  {
    field: 'Seating Capacity & Facilities',
    reason: 'Plan RSVP caps, audio/video gear, and hands-on lab requirements.',
    visibility: 'Organizers only',
  },
  {
    field: 'Terms Acceptance & Timestamp',
    reason: 'Confirm explicit agreement to non-commercial venue partnership rules.',
    visibility: 'Private compliance log',
  },
];

export function VenueTermsPage({ onBackHome, onNavigatePrivacy }: VenueTermsPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="bg-[var(--cds-bg)] text-[var(--cds-text-primary)]">
      <div aria-hidden="true" className="grid h-[3px] w-full grid-cols-4">
        {BRAND_SEGMENTS.map((color) => (
          <span key={color} style={{ backgroundColor: color }} className="block h-full w-full" />
        ))}
      </div>

      {/* Band 1: Hero */}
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
            <span className="text-[#525252]">Venue Partner Terms</span>
          </div>

          <h1 className="mt-6 text-[38px] font-light leading-[1.08] tracking-[-0.03em] text-[#161616] sm:text-[52px]">
            Venue Partner <span className="font-semibold text-[#0f62fe]">Terms &amp; Conditions</span>
          </h1>

          <p className="mt-4 max-w-[68ch] text-[17.5px] font-light leading-[1.6] text-[#525252]">
            Partner venues help keep IBM User Group Amravati free and accessible for developers
            across Vidarbha. These guidelines ensure every hosted space stays safe, unbiased, and
            community-first.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onNavigatePrivacy}
              className="inline-flex h-11 cursor-pointer items-center gap-2 border border-[#161616] bg-white px-5 text-[13.5px] font-medium text-[#161616] transition-colors hover:bg-[#161616] hover:text-white"
            >
              <span>Privacy Policy</span>
            </button>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6f6f6f] sm:ml-2">
              Effective Dec 2026 · {CHAPTER.location}
            </span>
          </div>
        </div>
      </section>

      {/* Band 2: Four Core Rules */}
      <section className="border-b border-[#e0e0e0] bg-[#f4f4f4] py-12">
        <div className="site-container">
          <p className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            Core Venue Partnership Rules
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

      {/* Band 3: Terms 01 – 04 */}
      <section className="section-band border-b border-[#e0e0e0] bg-white">
        <div className="site-container">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            Mandatory Policy Clauses
          </p>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            Fees, access &amp; non-commercial venue rules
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

      {/* Band 4: Welcome vs Not Allowed */}
      <section className="section-band border-b border-[#e0e0e0] bg-[#f4f4f4]">
        <div className="site-container">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            Practical Expectations
          </p>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            What&apos;s expected vs. what&apos;s not allowed
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-[#a7f0ba] border-t-[3px] border-t-[#198038] bg-white p-7">
              <div className="flex items-center gap-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#198038]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Welcome &amp; Included</span>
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

      {/* Band 5: Terms 05 – 07 */}
      <section className="section-band border-b border-[#e0e0e0] bg-white">
        <div className="site-container">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            Safety, Coordination &amp; Credit
          </p>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            Operational responsibilities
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

      {/* Band 6: Data Table */}
      <section className="section-band border-b border-[#e0e0e0] bg-[#f4f4f4]">
        <div className="site-container">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
            <Database className="h-4 w-4" />
            <span>Data Transparency</span>
          </div>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            Venue details we collect &amp; how they are used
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
              Stored privately by the organizing team. Read our{' '}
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

      {/* Bottom CTA */}
      <section className="border-b border-[#e0e0e0] bg-[#edf5ff] py-12">
        <div className="site-container flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0043ce]">
              Have a Space in Amravati?
            </p>
            <h3 className="mt-1 text-[24px] font-light text-[#161616]">
              Head back to Get involved to offer a venue.
            </h3>
          </div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex h-11 cursor-pointer items-center gap-2 bg-[#0f62fe] px-6 text-[13.5px] font-medium text-white transition-colors hover:bg-[#0353e9]"
          >
            <span>Back to Home</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

