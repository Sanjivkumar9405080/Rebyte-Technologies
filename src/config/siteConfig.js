/**
 * Central Site Configuration
 * ---------------------------------------------------------------------------
 * Edit company name, logo, tagline, contact details, social links, statistics,
 * testimonials, and accreditations in this single file. Every page updates
 * automatically.
 *
 * NOTE: Items marked `isSampleData: true` contain illustrative placeholder
 * values created for client-demo presentation and should be replaced with
 * verified client data prior to public production launch.
 */
export const siteConfig = {
  companyName: 'Rebyte Technology',
  companyShort: 'REBYTE TECH',
  legalName: 'Rebyte Technology Limited',
  logo: {
    useImage: false, // Set true and provide imageSrc to replace SVG monogram
    imageSrc: '',
    alt: 'Rebyte Technology logo',
  },
  tagline: 'REPAIR | REUSE | RECYCLE',
  shortTagline: 'Premium, Cost-Effective and Sustainable I.T. Solutions',
  description:
    'Specialists in Sustainable IT Managed Services. We are one of the UK’s market-leading providers of secure, ethical IT equipment disposal and repairs.',
  establishedSince: 2015,
  establishedYears: '11+',
  experienceBadgeTitle: '100% Experienced & ISO Certified',
  copyrightYear: 2026,
  poweredBy: 'Rebyte Digital',

  demoNotice: {
    enabled: true,
    badge: 'Sample Demo Data',
    statsDisclaimer:
      'Figures marked as illustrative are sample demonstration statistics for client preview.',
    testimonialsDisclaimer:
      'Sample testimonials displayed for prototype demonstration — replace with verified client reviews before launch.',
    accreditationsDisclaimer:
      'Displayed ISO / regulatory credentials are representative demo entries — confirm active certificate numbers prior to going live.',
  },

  contact: {
    email: 'sales@rebytetechnology.co.uk',
    infoEmail: 'info@rebytetechnology.co.uk',
    phone: '0161 480 0912',
    addressLine1: 'Unit 4 C/D Cromwell Road',
    addressLine2: 'Bredbury, Stockport SK6 2RF',
    city: 'Stockport, Greater Manchester',
    hours: 'Mon – Fri: 8:30am – 5:30pm',
  },

  social: {
    facebook: { label: 'Facebook', url: '/get-in-touch', external: false },
    linkedin: { label: 'LinkedIn', url: '/get-in-touch', external: false },
    email: { label: 'Email us', url: '/get-in-touch', external: false },
    instagram: { label: 'Instagram', url: '/get-in-touch', external: false },
  },

  stats: {
    isSampleData: true,
    customersServed: '4,000+',
    freeItadPercent: '80%',
    communityDonated: '1,200+',
    globalSuitesDonated: '60+',
    globalEwasteTonnes: '57M',
    projectedEwaste2050: '120M',
    ukEwasteTonnes: '1.5M',
    ukBusinessWasteTonnes: '200K+',
  },

  reviews: {
    isSampleData: true,
    score: '4.8',
    totalCount: 22,
    platform: 'Google',
    verifier: 'Verified Reviews (Demo)',
  },

  carbonStats: {
    waterLitres: 190,
    co2Kg: 225,
    desktopCo2Kg: 310,
    monitorCo2Kg: 145,
    gamingPcCo2Kg: 420,
  },

  testimonials: [
    {
      id: 'rev-1',
      isSampleData: true,
      name: 'Lloyd Connors',
      timeAgo: '1 year ago',
      rating: 5,
      avatarBg: '#0A3042',
      initials: 'LC',
      verified: true,
      text: 'Rebyte Technology are my go-to organisation for all our e-recycling and refurbished IT needs. From data destruction to asset recycling and disposal they are always able to help quickly. They pay extra attention to detail, which helps with asset auditing and compliance across every office site we operate.',
    },
    {
      id: 'rev-2',
      isSampleData: true,
      name: 'Josh Hartley',
      timeAgo: '2 years ago',
      rating: 5,
      avatarBg: '#3E765D',
      initials: 'JH',
      verified: true,
      text: 'I recently used Rebyte Technology for IT equipment recycling and a batch of refurbished laptops, and I could not be more impressed with their service. From the initial enquiry to the final delivery, the entire process was smooth, professional, and environmentally responsible.',
    },
    {
      id: 'rev-3',
      isSampleData: true,
      name: 'Allan Bean',
      timeAgo: '2 years ago',
      rating: 5,
      avatarBg: '#184863',
      initials: 'AB',
      verified: true,
      text: 'Quick and efficient service. The account team was really helpful getting our collection booked and our replacement monitors dispatched. The driver who collected the kit was friendly and super helpful. Great experience from start to finish.',
    },
    {
      id: 'rev-4',
      isSampleData: true,
      name: 'Sajid Zulfiqar',
      timeAgo: '1 year ago',
      rating: 5,
      avatarBg: '#254355',
      initials: 'SZ',
      verified: true,
      text: 'Fantastic experience ordering Grade A+ business laptops and SFF desktops for our expanding Manchester team. Every machine arrived spotless, freshly imaged with Windows 11 Pro, and backed by transparent carbon-saving documentation for our ESG report.',
    },
    {
      id: 'rev-5',
      isSampleData: true,
      name: 'Consult Hyperion',
      timeAgo: '8 months ago',
      rating: 5,
      avatarBg: '#0A3042',
      initials: 'CH',
      verified: true,
      text: 'We have partnered with Rebyte Technology for asset disposal and certified hardware supply across multiple refresh cycles. Communication is proactive, turnaround times are consistently fast, and the quality of refurbished devices rivals brand new stock.',
    },
  ],

  accreditations: [
    {
      code: 'ISO 9001:2015',
      isSampleData: true,
      title: 'Quality Management System',
      description:
        'Independent assurance that diagnostics, refurbishment grading, logistics, and customer support meet strict quality benchmarks.',
      badgeColor: '#0A3042',
    },
    {
      code: 'ISO/IEC 27001:2022',
      isSampleData: true,
      title: 'Information Security Management',
      description:
        'Audited security controls protecting confidential client hardware, chain-of-custody records, and certified data sanitisation workflows.',
      badgeColor: '#184863',
    },
    {
      code: 'ISO 14001:2015',
      isSampleData: true,
      title: 'Environmental Management System',
      description:
        'Verified environmental stewardship supporting continuous carbon reduction, reuse-first processing, and compliant zero-landfill waste streams.',
      badgeColor: '#3E765D',
    },
    {
      code: 'Microsoft',
      isSampleData: true,
      title: 'Registered Refurbisher Partner',
      description:
        'Authorised to install genuine, fully licensed Windows 11 Pro operating systems on eligible refurbished business laptops and desktop PCs.',
      badgeColor: '#0A3042',
    },
    {
      code: 'EA / T11',
      isSampleData: true,
      title: 'Upper-Tier Waste Carrier & T11 Exemption',
      description:
        'Environment Agency registered waste carrier, broker, and dealer operating an approved T11 exemption for electrical equipment repair and reuse.',
      badgeColor: '#3E765D',
    },
    {
      code: 'UK GDPR',
      isSampleData: true,
      title: 'Data Protection Compliant',
      description:
        'Full serial-level destruction certification and documented Data Processing Agreements aligned with UK GDPR and the Data Protection Act.',
      badgeColor: '#184863',
    },
  ],
};
