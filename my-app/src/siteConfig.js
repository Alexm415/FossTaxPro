// =============================================================================
// Foss Professional Tax Services ("Foss Tax Pro"): site content and facts
// -----------------------------------------------------------------------------
// This is the ONE file to edit when new details arrive (bio, credentials,
// hours, reviews, photos, etc.).
//
// Anything with `placeholder: true` is shown on the page with a visible
// "Placeholder" mark. Do not invent facts in this file. Every verified fact
// lists its source. Retrieved December 14, 2026.
//
// Sources
//   CARD  Karl's printed business card (photo supplied by Alexander)
//   HOME  https://www.fossprotax.com            (current Wix site, home)
//   SVC   https://www.fossprotax.com/blank-1    (Services)
//   ABOUT https://www.fossprotax.com/blank-2    (About)
//   BOOK  https://www.fossprotax.com/book-online and the four
//         /booking-calendar/... and /service-page/... pages it links to
//
// Images: the logo is used exactly as supplied (public/logo.jpg, untouched).
// No other images are used. Photo slots are layout placeholders: see the
// `photos` list below and the README.
// =============================================================================

const BOOKING_BASE = 'https://www.fossprotax.com'

export const siteConfig = {
  business: {
    name: 'Foss Professional Tax Services',
    shortName: 'Foss Tax Pro',
    // CARD: "YOUR TAXES DONE RIGHT!"
    tagline: 'Your taxes done right!',
    // Needed for the canonical link and absolute og:image. Not known yet.
    // TODO: set when the live domain is decided (www.fossprotax.com is the
    // current Wix site and the likely final domain).
    liveUrl: '',
  },

  person: {
    name: 'Karl Foss',
    // CARD: "Senior Tax Analyst"
    title: 'Senior Tax Analyst',
  },

  // CARD, HOME and BOOK contact pages.
  contact: {
    phone: { display: '(916) 238-8044', tel: '+19162388044' },
    email: 'karl@fossprotax.com',
    website: { href: 'https://www.fossprotax.com', display: 'www.fossprotax.com' },
    address: {
      line1: '2436 Professional Dr., Ste 300',
      city: 'Roseville',
      state: 'CA',
      zip: '95661',
    },
  },

  booking: {
    // BOOK: the existing online booking page.
    url: `${BOOKING_BASE}/book-online`,
    label: 'Book an appointment',
  },

  // HOME ("Meet Foss Professional Tax Services"), condensed. Their words.
  hero: {
    eyebrow: 'Tax preparation in Roseville, CA',
    headline: 'Your taxes done right!',
    subline:
      'Helping individuals, small businesses, corporations and nonprofits in the Sacramento area understand their taxes and optimize their tax strategies.',
  },

  // HOME / SVC: stated on the current site.
  highlights: [
    { title: 'Individuals and businesses', text: 'Personal and business income tax preparation.' },
    { title: 'In person or virtual', text: 'Appointments at the office or by video.' },
    { title: 'Credit, cash, check accepted', text: 'Pay the way that works for you.' },
    { title: 'Competitive pricing', text: 'Pricing depends on the services you need.' },
  ],

  // SVC (Services page). Wording follows the current site.
  services: [
    {
      id: 'individual',
      icon: 'person',
      title: 'Individual Income Tax Preparation',
      text: 'The team stays up to date on regulatory and legislative developments, both locally and nationally, so you can count on accurate guidance when your individual return is prepared.',
    },
    {
      id: 'problems',
      icon: 'alert',
      title: 'Tax Problems',
      text: 'Received an IRS letter, or one from your state’s tax agency? Foss Professional Tax Services can help.',
      // SVC, quoted as published by the business. Not independently verified.
      note: 'In 2022 Foss Professional Tax Services resolved over $20 million in tax debt for our clients.',
    },
    {
      id: 'business',
      icon: 'briefcase',
      title: 'Business Income Tax Preparation',
      text: 'Whether you have a sole proprietorship, a corporation, a partnership, a nonprofit or an LLC, Foss Professional Tax Services can prepare your tax return and offer insights into the business’s taxes and how to minimize the tax burden on your business.',
      tags: ['Sole proprietorship', 'Corporation', 'Partnership', 'Nonprofit', 'LLC'],
    },
  ],

  // ABOUT page and HOME. Paraphrase kept close to the source text.
  about: {
    heading: 'About Foss Professional Tax Services',
    paragraphs: [
      'The goal is always the same, whatever type of client: to give you an accurate picture of your tax situation, so you can operate with less stress and more profit.',
      'For individuals looking for help with tax filing, the firm offers a personal touch and precision that is unattainable with do-it-yourself software. For businesses, it provides services that assess overall financial health, with regular updates on which tax filings are necessary for your business.',
      'The firm describes itself as a versatile and ethical tax preparation service.',
    ],
    // PLACEHOLDER: Karl’s own bio and any credentials.
    bioPlaceholder: 'Bio placeholder. Karl’s own words about his background and how he works with clients will go here.',
    credentialsPlaceholder: 'Credentials placeholder (for example EA, CPA, PTIN or other designations). Add only what Karl confirms.',
    experiencePlaceholder: 'Years in business placeholder.',
  },

  // BOOK: names, durations and descriptions from the service pages. The
  // per-service URLs are the booking calendars linked from the Book Online page.
  // Prices: the site only says "Depends on Services", so none are shown.
  appointments: [
    {
      id: 'in-person',
      title: 'Tax Preparation, In Person',
      duration: '1 hr',
      text: 'Your tax return is prepared from start to finish during the appointment, and completed by the end of it.',
      href: `${BOOKING_BASE}/booking-calendar/tax-preparation-in-person`,
    },
    {
      id: 'drop-off-in-person',
      title: 'Tax Preparation, Drop Off In Person',
      duration: '30 min',
      text: 'A 30 minute in-person visit to drop off your tax documents. Your return is prepared and you are told as soon as it is ready.',
      href: `${BOOKING_BASE}/booking-calendar/tax-preparation-drop-off-in-person`,
    },
    {
      id: 'drop-off-virtual',
      title: 'Tax Preparation, Drop Off Virtual',
      duration: '30 min',
      text: 'A 30 minute virtual consultation to upload your tax documents. Your return is prepared and you are told as soon as it is ready.',
      href: `${BOOKING_BASE}/booking-calendar/tax-preparation-drop-off-virtual`,
    },
    {
      id: 'consultation',
      title: 'Tax Consultation',
      duration: '30 min',
      text: 'A meeting to go over your tax needs. Tax issues? Need a better tax strategy? Have tax questions?',
      href: `${BOOKING_BASE}/booking-calendar/tax-consultation`,
    },
  ],
  appointmentsNote: 'Pricing depends on the services you need. Credit, cash and check are accepted.',

  // PLACEHOLDERS: nothing here is verified.
  hours: { placeholder: true, text: 'Office hours placeholder. Confirm with Karl before publishing.' },
  testimonials: {
    placeholder: true,
    intro: 'Placeholders. Add real client reviews here, only with each client’s permission.',
    cards: [{ id: 't1' }, { id: 't2' }, { id: 't3' }],
  },

  // Photo slots (layout blocks only, no images are used).
  photos: {
    about: { label: 'Photo placeholder: Karl Foss portrait', ratio: '4 / 5' },
    office: { label: 'Photo placeholder: office exterior or interior', ratio: '16 / 9' },
  },

  disclaimer:
    'This website is for general information only and is not tax, legal or financial advice. Contact Foss Professional Tax Services about your specific situation.',

  // Everything Alexander still needs to supply. Mirrored in the README.
  placeholders: [
    'Karl’s bio (his own words)',
    'Credentials and designations (EA, CPA, PTIN, etc.): none verified, none shown',
    'Years in business: none verified, none shown',
    'Office hours',
    'Client reviews (real quotes with permission)',
    'Photos (see the photos-needed list in the README)',
    'Final live URL for the canonical link and absolute og:image URL',
    'Prices (the current site only says “Depends on Services”)',
    'Confirm the office address (card says 2436 Professional Dr., Wix booking pages say 3001 Douglas Blvd)',
  ],
}

export const mailto = (subject) =>
  `mailto:${siteConfig.contact.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

export const mapHref = () => {
  const a = siteConfig.contact.address
  const q = `${siteConfig.business.name}, ${a.line1}, ${a.city}, ${a.state} ${a.zip}`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
}
