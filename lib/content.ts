/* --------------------------------------------------------------------------
   Storm Security 300 — all site copy in one place.
   Facts come from the founder's public record (same source as the earlier
   sample). No invented reviews, statistics, phone numbers or emails.
   -------------------------------------------------------------------------- */

export const COMPANY = 'Storm Security 300'
export const LEGAL = 'Storm Security 300 LLC'
export const FOUNDER = 'Peter Storm'

export type NavItem = { href: string; label: string }

export const NAV: NavItem[] = [
  { href: '/services', label: 'Services' },
  { href: '/approach', label: 'Approach' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export const FACTS = [
  { term: 'Headquarters', value: 'New York, NY' },
  { term: 'Field experience', value: '30 years' },
  { term: 'Operating hubs', value: '5, on three continents' },
  { term: 'Working languages', value: 'English and Spanish' },
]

export type Service = {
  id: string
  title: string
  summary: string
  detail: string
  scope: string[]
}

export const SERVICES: Service[] = [
  {
    id: 'executive-protection',
    title: 'Executive protection',
    summary: 'Close protection for artists, executives, dignitaries and families.',
    detail:
      'A protective detail sized to the principal and the day: at home, in transit and in public. Agents are chosen for judgement and manners as much as for skill.',
    scope: ['Personal and residential details', 'Secure transport and arrivals', 'Public-contact management'],
  },
  {
    id: 'tour-security',
    title: 'Tour security',
    summary: 'One consistent team that travels with the artist from the first date to the last.',
    detail:
      'We advance each city before the artist arrives and keep the same people on the whole run wherever possible, so trust is built over the tour rather than reset every night.',
    scope: ['National and international tours', 'Venue, hotel and transfer advance', 'One team per run'],
  },
  {
    id: 'event-security',
    title: 'Festival and event security',
    summary: 'Physical security planned and managed for festivals, broadcasts and private functions.',
    detail:
      'From site planning to artist movement on the day, we work with venue operators and local police so there is one plan and one chain of communication.',
    scope: ['Site security planning', 'Artist and VIP movement', 'Venue and police liaison'],
  },
  {
    id: 'residential',
    title: 'Residential and property',
    summary: 'Ongoing security management for private estates, from Palm Beach to Southern Florida.',
    detail:
      'Coverage and protocols for residences and estates, including staff and visitor procedures, run as a continuing service rather than a one-off assignment.',
    scope: ['Estate and residence coverage', 'Staff and visitor protocols', 'Continuing property management'],
  },
  {
    id: 'dignitary',
    title: 'Dignitary protection',
    summary: 'Protective details for heads of state and officials, alongside police and federal agencies.',
    detail:
      'We arrive first and brief the other agencies as they come in, so the detail works from a single plan from the first movement.',
    scope: ['Joint agency briefings', 'Motorcade and arrival planning', 'Greeting and crowd management'],
  },
  {
    id: 'high-risk',
    title: 'High-risk deployments',
    summary: 'Personnel deployed to dangerous and conflict regions for work that cannot wait.',
    detail:
      'Deployments are planned before anyone travels, with in-country associates, communications and evacuation routes agreed in advance.',
    scope: ['Conflict-region deployments', 'In-country associates', 'Pre-deployment planning'],
  },
]

export type Phase = { title: string; body: string; checks: string[] }

export const PHASES: Phase[] = [
  {
    title: 'Advance',
    body: 'We arrive first. Routes are walked, rooms are seen, and the people who run the venue know us before the principal arrives.',
    checks: ['Route and venue walkthrough', 'Entry, exit and holding points', 'Medical and weather contingencies'],
  },
  {
    title: 'Brief',
    body: 'Because we arrive early, we brief early. When police and venue teams come in, there is already one plan on the table.',
    checks: ['Joint agency briefing', 'Roles and communications agreed', 'Principal’s preferences on record'],
  },
  {
    title: 'Protect',
    body: 'Calm, close and unobtrusive. The principal does what they came to do, and the detail judges in the moment when it is time to move.',
    checks: ['Close protection on the principal', 'Crowd awareness', 'Vehicles staged and ready'],
  },
  {
    title: 'Review',
    body: 'Every assignment ends with an honest review. What worked goes into the next plan; what did not is fixed before the next date.',
    checks: ['Incident notes', 'Client feedback', 'Plan refined for the next stop'],
  },
]

export const CASE = {
  label: 'U.N. week, New York',
  title: 'A head-of-state detail during the busiest week of the year in New York.',
  intro:
    'During U.N. week, Storm Security 300 provided the security detail for the President of Albania, working alongside the NYPD, the U.S. Secret Service and the District Attorney’s office.',
  steps: [
    {
      title: 'First on site',
      body: 'The team arrived ahead of every other agency involved in the visit.',
    },
    {
      title: 'Led the briefing',
      body: 'Being there first meant each agency was briefed as it arrived, so everyone worked from one plan.',
    },
    {
      title: 'Difficult conditions',
      body: 'A strong nor’easter, and a crowd of family and friends with many strangers among them.',
    },
    {
      title: 'Judgement in the moment',
      body: 'The President wished to greet everyone personally. The detail made that possible while staying ready to move him at any time.',
    },
  ],
  quote:
    'There were still a lot of people that were complete strangers — and that gets you nervous when the principal wants to shake everyone’s hands.',
}

export type Hub = { city: string; role: string }

export const HUBS: Hub[] = [
  { city: 'New York', role: 'Headquarters' },
  { city: 'Miami', role: 'South Florida and Palm Beach' },
  { city: 'Texas', role: 'Touring and event support' },
  { city: 'Costa Rica', role: 'Central America' },
  { city: 'Nepal', role: 'South Asia and high-risk regions' },
]

export type ClientGroup = { label: string; names: string[] }

export const CLIENT_GROUPS: ClientGroup[] = [
  { label: 'Festivals and broadcast', names: ['Rolling Loud', 'EDC', 'iHeartRadio', 'SHOWTIME Sports'] },
  { label: 'Labels and studios', names: ['Sony Records', 'Atlantic Records', 'Warner Records', 'Remarkable Films'] },
  {
    label: 'Institutions and private',
    names: ['Council on Foreign Relations', 'Le Foliage, Palm Beach', 'China Club', 'KICKIN IT charity event'],
  },
]

export const PRINCIPLES = [
  {
    title: 'Consistency',
    body: 'The same people, the same standards, from the first date to the last.',
  },
  {
    title: 'Honesty',
    body: 'We tell clients plainly what we can cover, and what we cannot.',
  },
  {
    title: 'Relationships',
    body: 'Good work comes from trust built with clients, venues and agencies over time.',
  },
]

export const FAQ = [
  {
    q: 'Who do you protect?',
    a: 'Artists on tour, executives, visiting dignitaries, families and private residences, and the festivals, broadcasts and venues they move through.',
  },
  {
    q: 'Do you work alongside police and federal agencies?',
    a: 'Yes. On dignitary assignments we have worked alongside the NYPD, the U.S. Secret Service and the District Attorney’s office.',
  },
  {
    q: 'Can your agents travel with us?',
    a: 'Yes. Agents travel with the artist from city to city, and we keep the same people on the whole run wherever possible.',
  },
  {
    q: 'Do you operate outside the United States?',
    a: 'We have associates in Costa Rica and Nepal and deploy personnel to high-risk regions. Tell us where you are going and we will tell you honestly what we can cover there.',
  },
  {
    q: 'Can we work with you in Spanish?',
    a: 'Sí. Briefings, communications and client contact can all run in English or Spanish.',
  },
  {
    q: 'How do you handle confidentiality?',
    a: 'Client details stay private unless the client chooses otherwise. Discretion is part of the job, not an extra.',
  },
]

export const REQUEST_SERVICES = SERVICES.map((s) => ({ id: s.id, label: s.title }))
