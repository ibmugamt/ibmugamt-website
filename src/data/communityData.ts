// Details for IBM User Group Amravati.
// Sources: IBM Community page, Luma calendar (luma.com/ibmugamt),
// Luma events (luma.com/xxu0wdn5, luma.com/u4hx7wj0), and organizers' public GitHub profiles.

import amitKumarYadavImg from '../assets/amit-kumar-yadav.jpg';
import karamveerImg from '../assets/karamveer-singh-oberoi.jpg';
import rutujaImg from '../assets/rutuja-ghongade.jpg';
import aditiImg from '../assets/aditi-deshmukh.jpg';

export type EventStatus = 'upcoming' | 'past';
export type InvolvementType = 'Speak at an Event' | 'Support with a Venue' | 'Volunteer / Sponsor';

export interface EventEntry {
  id: string;
  title: string;
  status: EventStatus;
  type: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  priceLabel: string;
  description: string;
  highlights: string[];
  topics: string[];
  host: string;
  linkLabel: string;
  linkUrl: string;
  image: 'dev-conf' | 'tech-connect';
  imagePosition?: string;
  imageAlt: string;
}

export interface LeaderEntry {
  id: string;
  name: string;
  initials: string;
  role: string;
  subtitle?: string;
  color: string;
  avatarUrl: string | null;
  objectPosition?: string;
  imageScale?: number;
  linkedinUrl: string;
  githubUrl: string;
}

export interface InvolvementOption {
  id: InvolvementType;
  title: string;
  summary: string;
  points: string[];
  ctaLabel: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface ResourceLink {
  title: string;
  description: string;
  url: string;
}

export const CHAPTER = {
  name: 'IBM User Group Amravati',
  shortName: 'IBM UG Amravati',
  handle: 'ibmugamt',
  location: 'Amravati, Maharashtra',
  region: 'Vidarbha, India',
  tagline:
    'A local developer community in Amravati bringing people together for talks, hands-on workshops, conferences, and real-world engineering with AI, IBM Bob, and IBM Cloud.',
  about:
    'We started IBM User Group Amravati to get developers and curious builders across Vidarbha in the same room. No gatekeeping and no paid tickets — just honest talks, live demos, and good conversations around cloud, AI, and shipping software.',
  links: {
    ibmCommunity:
      'https://community.ibm.com/community/user/usergroup?CommunityKey=715eeb9e-b1c4-484f-824e-019fd8d6abde',
    lumaCalendar: 'https://luma.com/ibmugamt',
    github: 'https://github.com/ibmugamt',
    linkedin: 'https://www.linkedin.com/company/ibmugamt',
    ibmBob: 'https://www.ibm.com/products/bob',
    ibmDeveloper: 'https://developer.ibm.com/',
    ibmCloud: 'https://www.ibm.com/cloud',
    skillsBuild: 'https://skillsbuild.org/',
  },
};

export const FOCUS_AREAS = [
  {
    title: 'AI & IBM Bob',
    description: 'Testing AI-powered IDEs, agentic workflows, and how they actually hold up in code.',
  },
  {
    title: 'IBM Cloud',
    description: 'Getting hands-on with containers, APIs, deployments, and cloud architecture.',
  },
  {
    title: 'Meetups & Jams',
    description: 'Casual in-person talks, live walkthroughs, and time to meet people building locally.',
  },
];

export const EVENTS: EventEntry[] = [
  {
    id: 'dev-conf-amravati-2027',
    title: 'Dev Conf Amravati 2027',
    status: 'upcoming',
    type: 'Conference',
    dateLabel: 'Jan 3, 2027',
    timeLabel: '8:00 AM – 5:00 PM IST',
    location: 'Amravati, Maharashtra',
    priceLabel: 'Free',
    description:
      'A full day in Amravati digging into IBM’s ecosystem, AI, and modern software engineering. Check the Luma page for the exact address and check-in timing.',
    highlights: [
      'IBM Bob & agentic AI from design and coding through testing and modernization',
      'How teams apply AI to real engineering problems',
      'Cloud and hybrid setups that scale cleanly',
      'Practical sessions built around trying things out live',
    ],
    topics: ['IBM Bob & Agentic AI', 'Enterprise AI', 'Cloud & Hybrid'],
    host: 'IBM User Group Amravati · Amit Kumar Yadav',
    linkLabel: 'Register on Luma',
    linkUrl: 'https://luma.com/xxu0wdn5',
    image: 'dev-conf',
    imageAlt: 'Dev Conf Amravati 2027 conference artwork',
  },
  {
    id: 'ibm-tech-connect',
    title: 'IBM Tech Connect',
    status: 'past',
    type: 'Meetup',
    dateLabel: 'Nov 28, 2026',
    timeLabel: '12:00 PM – 5:00 PM IST',
    location: 'Amravati, Maharashtra',
    priceLabel: 'Free',
    description:
      'An afternoon meetup exploring IBM Bob and AI-powered IDEs — looking closely at where AI helps you write and understand code, and where your own judgment matters most.',
    highlights: [
      'Live walkthrough of IBM Bob and AI-assisted IDE workflows',
      'Honest discussion on reviewing and trusting generated code',
      'Open Q&A and hanging out with local developers',
    ],
    topics: ['IBM Bob', 'AI-Powered IDEs', 'Developer Workflows'],
    host: 'IBM User Group Amravati · Amit Kumar Yadav',
    linkLabel: 'View on Luma',
    linkUrl: 'https://luma.com/u4hx7wj0',
    image: 'tech-connect',
    imagePosition: '50% 32%',
    imageAlt: 'Amit Kumar Yadav speaking at IBM Tech Connect in Amravati',
  },
];

export const LEADERS: LeaderEntry[] = [
  {
    id: 'amit-kumar-yadav',
    name: 'Amit Kumar Yadav',
    initials: 'AY',
    role: 'Organizer',
    subtitle: 'Software Developer · MetaMorphoSys Technologies',
    color: '#0f62fe',
    avatarUrl: amitKumarYadavImg,
    objectPosition: '50% 14%',
    imageScale: 1,
    linkedinUrl: 'https://www.linkedin.com/in/amityadav72',
    githubUrl: 'https://github.com/amityadav72',
  },
  {
    id: 'karamveer-singh-oberoi',
    name: 'Karamveer Oberoi',
    initials: 'KO',
    role: 'Organizer',
    subtitle: 'Product Engineer · Gyanvix',
    color: '#003a6d',
    avatarUrl: karamveerImg,
    objectPosition: '50% 18%',
    imageScale: 1.08,
    linkedinUrl: 'https://www.linkedin.com/in/karamveersinghoberoi2648',
    githubUrl: 'https://github.com/karamveer2648',
  },
  {
    id: 'rutuja-ghongade',
    name: 'Rutuja Ghongade',
    initials: 'RG',
    role: 'Organizer',
    subtitle: 'Associate Software Developer · Virtous',
    color: '#9f1853',
    avatarUrl: rutujaImg,
    objectPosition: '50% 38%',
    imageScale: 1.45,
    linkedinUrl: 'https://www.linkedin.com/in/rutuja-ghongade-899a2b290/',
    githubUrl: 'https://github.com/rutujaaaa20',
  },
  {
    id: 'aditi-deshmukh',
    name: 'Aditi Deshmukh',
    initials: 'AD',
    role: 'Organizer',
    subtitle: 'Community & Event Coordination',
    color: '#6929c4',
    avatarUrl: aditiImg,
    objectPosition: '50% 18%',
    imageScale: 1,
    linkedinUrl: 'https://www.linkedin.com/in/aditi-deshmukh-16516b385/',
    githubUrl: 'https://github.com/aditideshmukh36123-glitch',
  },
];

export const INVOLVEMENT_OPTIONS: InvolvementOption[] = [
  {
    id: 'Speak at an Event',
    title: 'Speak at an event',
    summary:
      'Built something cool or learned something the hard way? Come share it — first-time speakers are just as welcome as regulars.',
    points: [
      'AI, IBM Bob, Cloud, DevOps, or general engineering',
      '20 min lightning talk, 45 min deep dive, or live demo',
      'We’ll help you shape the flow if it’s your first talk',
    ],
    ctaLabel: 'Propose a talk',
  },
  {
    id: 'Support with a Venue',
    title: 'Support with a venue',
    summary:
      'Have a hall, office floor, or coworking space in Amravati? Offering a room is one of the biggest ways to help keep meetups free.',
    points: [
      'Space for roughly 40–200+ people',
      'Projector or big screen, mic, and decent Wi-Fi',
      'Full shout-out on Luma and meetup announcements',
    ],
    ctaLabel: 'Offer a venue',
  },
  {
    id: 'Volunteer / Sponsor',
    title: 'Volunteer or sponsor',
    summary:
      'Every meetup needs hands on the ground — volunteer your time, or support snacks, badges, or swag to keep events running smoothly.',
    points: [
      'Volunteer for check-in, photos, design, or AV setup',
      'Support refreshments, printed badges, or stickers',
      'Work directly with our organizing crew',
    ],
    ctaLabel: 'Volunteer / Support',
  },
];

export const FAQS: FaqEntry[] = [
  {
    id: 'who-can-join',
    question: 'Who can join IBM User Group Amravati?',
    answer:
      'Anyone curious about software, AI, cloud, or modern engineering — whether you’re just getting started or have been building and shipping code for years.',
  },
  {
    id: 'cost',
    question: 'Are events free to attend?',
    answer:
      'Yes. Joining the community and attending our talks, workshops, conferences, and meetups is free — just RSVP on Luma so we can plan seating properly.',
  },
  {
    id: 'experience',
    question: 'Do I need prior experience with IBM tools or cloud?',
    answer:
      'Not at all. Most sessions include clear context, live walkthroughs, and open Q&A, so you can follow along even if you’re exploring IBM Bob or IBM Cloud for the first time.',
  },
  {
    id: 'location-updates',
    question: 'Where are events held, and how do I stay updated?',
    answer:
      'We’re based in Amravati, Maharashtra (Vidarbha). Exact venue addresses, check-in details, and timings are always published on each event’s Luma page. Subscribe at luma.com/ibmugamt and follow us on LinkedIn or IBM Community for announcements.',
  },
  {
    id: 'what-to-bring',
    question: 'What should I bring to a session or workshop?',
    answer:
      'Bring your Luma RSVP confirmation and a charged laptop if the event includes hands-on labs. Any specific setup steps or prerequisites are posted in advance on the Luma event page.',
  },
  {
    id: 'speak',
    question: 'Can first-time speakers propose a talk?',
    answer:
      'Definitely. Whether it’s a 20-minute lightning talk, a live demo, or a 45-minute deep dive, submit your idea under “Get involved → Speak at an event.” Our team is happy to help you shape the session.',
  },
  {
    id: 'venue-volunteer',
    question: 'How can I offer a venue, volunteer, or support an event?',
    answer:
      'Use the “Get involved” section above to share venue details, sign up for event volunteering, or offer refreshments and swag support. Your message goes straight to our organizing team, and we’ll follow up directly.',
  },
  {
    id: 'official',
    question: 'Is this an official IBM Corporation website?',
    answer:
      'No. IBM User Group Amravati is an independent, community-led user group hosted on IBM Community and run by local developers and organizers in Amravati.',
  },
  {
    id: 'privacy',
    question: 'How is my privacy handled on this site?',
    answer:
      'Visitor analytics are strictly opt-in — nothing is tracked if you click Decline. When you submit a form, your details are used only by the organizing team to follow up about community events. You can change your choice anytime using the Privacy Policy link in the footer.',
  },
];

export const LINKS: ResourceLink[] = [
  {
    title: 'IBM Community',
    description: 'Join the group and catch chapter threads.',
    url: CHAPTER.links.ibmCommunity,
  },
  {
    title: 'Luma Calendar',
    description: 'Every upcoming meetup and RSVP link.',
    url: CHAPTER.links.lumaCalendar,
  },
  {
    title: 'LinkedIn',
    description: 'Announcements and event recaps from @ibmugamt.',
    url: CHAPTER.links.linkedin,
  },
  {
    title: 'GitHub',
    description: 'Code, demos, and shared community repos.',
    url: CHAPTER.links.github,
  },
  {
    title: 'IBM Bob',
    description: 'IBM’s AI-powered coding partner.',
    url: CHAPTER.links.ibmBob,
  },
  {
    title: 'IBM Developer',
    description: 'Hands-on tutorials, patterns, and docs.',
    url: CHAPTER.links.ibmDeveloper,
  },
];
