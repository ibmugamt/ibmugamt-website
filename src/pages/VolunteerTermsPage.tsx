import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  Camera,
  Check,
  CheckCircle2,
  Database,
  Lock,
  MegaphoneOff,
  Plane,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { CHAPTER } from '../data/communityData';

interface VolunteerTermsPageProps {
  onBackHome: () => void;
  onNavigatePrivacy: () => void;
}

const BRAND_SEGMENTS = ['#a56eff', '#0f62fe', '#82cfff', '#d02670'];

const CORE_RULES = [
  {
    accent: '#0f62fe',
    icon: Wallet,
    label: 'Volunteer Role',
    stat: 'Unpaid',
    text: 'All volunteering is community-driven. No salary, stipend, commission, or cash payout is provided.',
  },
  {
    accent: '#6929c4',
    icon: Plane,
    label: 'Expenses',
    stat: 'Self-Funded',
    text: 'Personal travel, commute, stays, and incidental expenses are not funded or reimbursed.',
  },
  {
    accent: '#0072c3',
    icon: MegaphoneOff,
    label: 'Self-Promo & Sales',
    stat: 'Not Allowed',
    text: 'No using volunteer access to promote personal services, companies, courses, or hiring.',
  },
  {
    accent: '#9f1853',
    icon: Lock,
    label: 'Attendee Data',
    stat: 'Strictly Private',
    text: 'Copying, exporting, or messaging attendee details outside official event ops is prohibited.',
  },
];

const PRIMARY_TERMS = [
  {
    num: '01',
    icon: Wallet,
    accent: '#0f62fe',
    title: 'Unpaid & Voluntary Community Support',
    summary: 'Zero salary, stipend, or financial compensation.',
    body: 'Volunteering or offering informal support (badges, refreshments, stickers, photography, design, AV, or check-in) for IBM User Group Amravati is strictly voluntary. No monetary payment, commission, or employment guarantee is offered or implied.',
  },
  {
    num: '02',
    icon: Plane,
    accent: '#6929c4',
    title: 'No Travel, Commute, or Expense Funding',
    summary: 'Travel and personal costs are not reimbursed.',
    body: 'IBM User Group Amravati does not fund or reimburse local travel, fuel, transit fares, hotel stays, or personal expenses incurred while volunteering. Any refreshments or community swag available at the event are shared equally as a thank-you.',
  },
  {
    num: '03',
    icon: MegaphoneOff,
    accent: '#0072c3',
    title: 'No Personal, Brand, or Commercial Promotion',
    summary: 'Community service first — never a sales channel.',
    body: 'Volunteers and community supporters may not use event roles, check-in desks, microphones, or group chats for personal promotion, agency/business sales pitches, paid courses, affiliate links, or unauthorized sponsor branding.',
  },
  {
    num: '04',
    icon: Lock,
    accent: '#9f1853',
    title: 'Strict Attendee Privacy & Confidentiality',
    summary: 'Protect every guest’s personal information.',
    body: 'If your role gives temporary access to attendee names, check-in lists, or RSVP QR codes, you must use them exclusively for event-day check-in. Saving, photographing, exporting, selling, or contacting attendees privately for marketing is strictly forbidden.',
  },
];

const SECONDARY_TERMS = [
  {
    num: '05',
    icon: Users,
    accent: '#0f62fe',
    title: 'Respectful Code of Conduct',
    body: 'Volunteers represent the room. Treat every attendee, speaker, venue staff member, and fellow volunteer with respect. Harassment, exclusion, discrimination, or misuse of organizer privileges will result in immediate removal.',
  },
  {
    num: '06',
    icon: ShieldCheck,
    accent: '#6929c4',
    title: 'No Official IBM Employment Claims',
    body: 'IBM User Group Amravati is an independent community-led chapter. Volunteering does not imply employment, official spokesperson status, endorsement, or certification from IBM Corporation.',
  },
  {
    num: '07',
    icon: Camera,
    accent: '#0072c3',
    title: 'Event Media & Credit',
    body: 'Photos, designs, or videos created while volunteering may be shared on @ibmugamt channels to document the event with credit where appropriate. Thank-you shout-outs may include your name and role if agreed.',
  },
];

const ALLOWED_ITEMS = [
  'Helping run check-in, AV, design, photography, logistics, or refreshments',
  'Listing accurate community volunteering experience on LinkedIn/resume',
  'Receiving shout-outs and credit from organizers after community events',
  'Learning directly alongside local speakers, organizers, and builders',
];

const NOT_ALLOWED_ITEMS = [
  'Expecting wages, stipends, travel reimbursement, or paid sponsorship perks',
  'Exporting, saving, or sharing attendee contact details or check-in lists',
  'Pitching paid products, courses, or agencies while wearing organizer badges',
  'Claiming official IBM Corporation employment or authority',
];

const DATA_ROWS = [
  {
    field: 'Name, Email & Phone',
    reason: 'Coordinate volunteer rosters, briefings, and event-day updates.',
    visibility: 'Organizers only',
  },
  {
    field: 'LinkedIn / GitHub URL',
    reason: 'Understand skills and credit volunteer contributors if requested.',
    visibility: 'Organizers only',
  },
  {
    field: 'Preferred Role & Experience',
    reason: 'Assign suitable tasks (check-in, design, photo/AV, refreshments).',
    visibility: 'Organizers only',
  },
  {
    field: 'Availability & Notes',
    reason: 'Plan weekend/event-day shifts accurately.',
    visibility: 'Organizers only',
  },
  {
    field: 'Terms Acceptance & Timestamp',
    reason: 'Confirm explicit agreement to unpaid, private, non-commercial rules.',
    visibility: 'Private compliance log',
  },
];

export function VolunteerTermsPage({ onBackHome, onNavigatePrivacy }: VolunteerTermsPageProps) {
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
            <span className="text-[#525252]">Volunteer &amp; Support Terms</span>
          </div>

          <h1 className="mt-6 text-[38px] font-light leading-[1.08] tracking-[-0.03em] text-[#161616] sm:text-[52px]">
            Volunteer &amp; Support <span className="font-semibold text-[#0f62fe]">Terms</span>
          </h1>

          <p className="mt-4 max-w-[68ch] text-[17.5px] font-light leading-[1.6] text-[#525252]">
            Every meetup runs because local community members lend a hand. These terms keep
            volunteering transparent, unpaid, respectful, and protective of attendee privacy.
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
            Core Volunteer Rules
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
            Voluntary service, non-promotion &amp; attendee privacy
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
            Practical Guidelines
          </p>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            What&apos;s welcome vs. what&apos;s not allowed
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-[#a7f0ba] border-t-[3px] border-t-[#198038] bg-white p-7">
              <div className="flex items-center gap-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#198038]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Welcome &amp; Encouraged</span>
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
            Conduct, Scope &amp; Attribution
          </p>
          <h2 className="section-heading mt-2 font-light text-[#161616]">
            Additional volunteer guidelines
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
            Volunteer details we collect &amp; how they are used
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
              Want to Lend a Hand?
            </p>
            <h3 className="mt-1 text-[24px] font-light text-[#161616]">
              Head back to Get involved to sign up as a volunteer.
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

