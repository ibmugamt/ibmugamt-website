
# IBM UG Amravati

Simple, clean React showcase for **IBM User Group Amravati** (`@ibmugamt`).

**Live Site:** https://ibmugamt.tech/

## Run Locally
```bash
npm install
npm run dev
npm run build
```

## Deployment
Automatic deployment to GitHub Pages is configured via `.github/workflows/deploy.yml` on every push to `main`. In GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.

## Structure
- `src/data/communityData.ts` — All editable chapter info, events, team members, and links.
- `src/components/LandingIntro.tsx` — Welcome intro animation ("Welcome to IBM UG Amravati") with skip control on page load.
- `src/components/Header.tsx` — Clean top navigation with mobile drawer and Luma link.
- `src/components/Hero.tsx` — Chapter overview and primary links.
- `src/components/AboutSection.tsx` — Group summary and 3 focus areas.
- `src/components/EventsSection.tsx` — Upcoming and Past events with filter tabs.
- `src/components/LeadershipSection.tsx` — Core team organizers.
- `src/components/GetInvolvedSection.tsx` — Speak at an event, venue partner, and volunteer forms connected to Google Sheets (`Code.gs`).
- `src/components/PrivacyConsent.tsx` — Opt-in Privacy Policy banner, modal, and consent-first visitor tracking.
- `google-apps-script/Code.gs` — Google Apps Script backend (`Speakers`, `Venue Partners`, `Volunteers`, and `Visitors` tabs). See `google-apps-script/README.md` for setup steps.
- `src/components/FaqSection.tsx` — Common questions accordion.
- `src/components/Footer.tsx` — Official resources, direct chapter links (IBM Community, Luma, LinkedIn, GitHub), and disclaimer.

## Official Links
- IBM Community: https://community.ibm.com/community/user/usergroup?CommunityKey=715eeb9e-b1c4-484f-824e-019fd8d6abde
- Luma: https://luma.com/ibmugamt
- LinkedIn: https://www.linkedin.com/company/ibmugamt
- GitHub: https://github.com/ibmugamt
