export type PageId = 'home' | 'services' | 'specializations' | 'about' | 'contact';

export interface OpeningRole {
  id: string;
  title: string;
  category: 'supervisors' | 'technicians' | 'logistics-support';
  categoryLabel: string;
  qualification: string;
  experience: string;
  salary: string;
  extraNote?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  phase: 1 | 2 | 3 | 4;
}

export interface SpecializationSector {
  id: string;
  name: string;
  group: 'engineering' | 'industrial' | 'hospitality-health';
  groupLabel: string;
  summary: string;
  keyRoles: string[];
}

export interface MarketCountry {
  name: string;
  region: 'GCC' | 'Europe' | 'Asia';
  focus: string;
  highlight: string;
}

export const COMPANY_INFO = {
  name: 'AL SKY OVERSEAS RECRUITMENT CONSULTANTS',
  shortName: 'AL SKY OVERSEAS',
  tagline: 'Enthusiastic in making better lives',
  director: 'Muhammed Yaceen',
  directorTitle: 'Director of AL SKY Overseas',
  copyright: '© 2026 AL SKY Overseas Recruitment Consultants. All rights reserved.',
  primaryPhone: '+91 96299 34959',
  primaryPhoneHref: '+919629934959',
  secondaryPhone: '+91 94426 08060',
  secondaryPhoneHref: '+919442608060',
  tertiaryPhone: '+91 87549 54015',
  tertiaryPhoneHref: '+918754954015',
  landline: '0441-6994551',
  whatsappNumber: '919629934959',
  emails: {
    primary: 'yaceen@alskyoverseas.com',
    secondary: 'ykamals@yahoo.co.in',
    recruitment: 'alskyrequirement@gmail.com',
  },
  offices: [
    {
      id: 'chennai',
      badge: 'Corporate Office',
      city: 'Chennai, Tamil Nadu',
      address: '280, Ring Road Housing Sector, Near Madhavaram Bus Station, Madhavaram, Chennai, Tamil Nadu',
      phones: ['+91 96299 34959', '+91 87549 54015', '0441-6994551'],
      email: 'yaceen@alskyoverseas.com',
      coordinates: { lat: 13.158324, lng: 80.228742 },
      mapsUrl: 'https://www.google.com/maps?q=13.158324,80.228742',
    },
    {
      id: 'trichy',
      badge: 'Branch Office',
      city: 'Tiruchirappalli, Tamil Nadu',
      address: '15, 3rd Floor, J.J Tower, Madurai Main Road, Marakadai, Tiruchirappalli, Tamil Nadu - 620008',
      phones: ['+91 94426 08060', '+91 96299 34959'],
      email: 'alskyrequirement@gmail.com',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Marakadai+Tiruchirappalli+620008',
    },
  ],
};

export const HERO_PATHWAYS = [
  {
    id: 'specializations' as PageId,
    code: '01',
    title: 'Area of Specialization',
    description:
      'Dedicated manpower sourcing across 12 industrial, engineering, hospitality, logistics, and healthcare sectors.',
    meta: '12 Core Industries',
    cta: 'Explore Sectors',
  },
  {
    id: 'services' as PageId,
    code: '02',
    title: 'Recruitment & Mobilization',
    description:
      'Structured 12-step recruitment process spanning sourcing, practical trade testing, medicals, visas, and safe departure.',
    meta: '12-Step Process',
    cta: 'View Workflow',
  },
  {
    id: 'services' as PageId,
    hashSection: 'openings',
    code: '03',
    title: 'Current Openings',
    description:
      'Active international openings for engineering supervisors, certified technicians, operators, drivers, and support staff.',
    meta: '12 Active Roles',
    cta: 'Browse Openings',
  },
];

export const WHY_US_PILLARS = [
  {
    num: '01',
    title: 'Proactive & Ethical Approach',
    description:
      'We bridge employer expectations and candidate aspirations with transparent, ethical recruitment built for mutual success.',
  },
  {
    num: '02',
    title: 'Commitment to Service Quality',
    description:
      'Dedicated specialists oversee client servicing, research, recruitment advertising, legal vetting, and documentation.',
  },
  {
    num: '03',
    title: 'Swift Execution of Formalities',
    description:
      'Quick, disciplined handling of cumbersome visa, medical, and emigration clearance paperwork to avoid mobilization delays.',
  },
  {
    num: '04',
    title: 'Modern IT & Custom ERP System',
    description:
      'State-of-the-art IT infrastructure powered by a custom-built ERP platform to track every candidate milestone cleanly.',
  },
  {
    num: '05',
    title: 'Extensive Qualified Database',
    description:
      'Deep, continually vetted talent pool across India supplying supervisors, trade specialists, operators, and support personnel.',
  },
  {
    num: '06',
    title: 'Strict Timeframe Commitments',
    description:
      'Milestone-driven scheduling ensures international clients receive mobilized teams strictly within agreed project windows.',
  },
  {
    num: '07',
    title: 'Personalized Client Solutions',
    description:
      'Tailored sourcing and evaluation plans customized to fit each organization’s technical standards and operational culture.',
  },
  {
    num: '08',
    title: 'Cost-Effective Deployment',
    description:
      'Streamlined sourcing and execution workflows that deliver reliable international manpower with high operational value.',
  },
];

export const PROCESS_PHASES = [
  {
    phase: 1 as const,
    label: 'Phase 01',
    title: 'Planning & Talent Outreach',
    summary: 'Aligning client requirements, project timelines, and targeted multi-channel recruitment.',
  },
  {
    phase: 2 as const,
    label: 'Phase 02',
    title: 'Sourcing & Practical Testing',
    summary: 'Targeting qualified Indian candidates, scheduling interviews, and verifying hands-on trade skills.',
  },
  {
    phase: 3 as const,
    label: 'Phase 03',
    title: 'Medical & Visa Processing',
    summary: 'Coordinating medical examinations, formal offer issuance, and embassy visa stamping procedures.',
  },
  {
    phase: 4 as const,
    label: 'Phase 04',
    title: 'Clearance & Safe Departure',
    summary: 'Completing immigration paperwork, flight departure coordination, and candidate safety assurance.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 1,
    title: 'Client Requirements & Needs',
    description: 'Capture detailed job specifications, headcount targets, qualifications, and project timelines from the client.',
  },
  {
    number: '02',
    phase: 1,
    title: 'Establishment of Work Plan',
    description: 'Structure a milestone-driven sourcing, screening, and mobilization plan tailored to client deadlines.',
  },
  {
    number: '03',
    phase: 1,
    title: 'Newspaper & Channel Advertising',
    description: 'Release targeted recruitment advertisements in newspapers and regional talent channels as required.',
  },
  {
    number: '04',
    phase: 2,
    title: 'Sourcing Skilled Candidates',
    description: 'Identify and shortlist experienced, trade-qualified professionals from our custom ERP database.',
  },
  {
    number: '05',
    phase: 2,
    title: 'Interview Scheduling',
    description: 'Arrange structured interview sessions between shortlisted candidates and client hiring delegates.',
  },
  {
    number: '06',
    phase: 2,
    title: 'Practical Candidate Testing',
    description: 'Conduct practical, hands-on skill assessments to validate technical readiness before selection.',
  },
  {
    number: '07',
    phase: 3,
    title: 'Medical Examination',
    description: 'Coordinate required medical fitness screening for selected candidates prior to visa processing.',
  },
  {
    number: '08',
    phase: 3,
    title: 'Offer Letter Generation',
    description: 'Prepare and issue formal employment offer letters outlining verified salary and work terms.',
  },
  {
    number: '09',
    phase: 3,
    title: 'Visa Stamping Procedure',
    description: 'Manage document submission and visa stamping formalities accurately for destination country entry.',
  },
  {
    number: '10',
    phase: 4,
    title: 'Immigration Clearance Paperwork',
    description: 'Complete all mandatory emigration and departure clearance documentation without administrative bottlenecks.',
  },
  {
    number: '11',
    phase: 4,
    title: 'Departure of Candidates',
    description: 'Coordinate pre-departure briefing, travel itineraries, and smooth outbound mobilization.',
  },
  {
    number: '12',
    phase: 4,
    title: 'Candidate Safety & Welfare',
    description: 'Confirm safe arrival and prioritize candidate safety and smooth onboarding at the workplace.',
  },
];

export const CURRENT_OPENINGS: OpeningRole[] = [
  {
    id: 'electrical-supervisor',
    title: 'Electrical Supervisor',
    category: 'supervisors',
    categoryLabel: 'Engineering & Supervisors',
    qualification: 'ITI / Diploma / Engineering',
    experience: '3–5 years',
    salary: '60K–80K / month',
  },
  {
    id: 'mechanical-supervisor',
    title: 'Mechanical Supervisor',
    category: 'supervisors',
    categoryLabel: 'Engineering & Supervisors',
    qualification: 'ITI / Diploma / Engineering',
    experience: '3–5 years',
    salary: '60K–95K / month',
  },
  {
    id: 'civil-supervisor',
    title: 'Civil Supervisor',
    category: 'supervisors',
    categoryLabel: 'Engineering & Supervisors',
    qualification: 'ITI / Diploma / Engineering',
    experience: '3–5 years',
    salary: '55K–70K / month',
  },
  {
    id: 'hvac-mep-supervisor',
    title: 'HVAC & MEP Supervisor',
    category: 'supervisors',
    categoryLabel: 'Engineering & Supervisors',
    qualification: 'ITI / Diploma / Engineering',
    experience: '3 years',
    salary: '25K–70K / month',
  },
  {
    id: 'telecom-technician',
    title: 'Telecom Technician',
    category: 'technicians',
    categoryLabel: 'Technicians & Trades',
    qualification: 'ITI / Diploma / Engineering',
    experience: '3 years',
    salary: '25K–55K / month',
  },
  {
    id: 'fire-fighting-technician',
    title: 'Fire Fighting Technician',
    category: 'technicians',
    categoryLabel: 'Technicians & Trades',
    qualification: 'ITI / Diploma / Engineering',
    experience: '3 years',
    salary: '25K–55K / month',
  },
  {
    id: 'machine-operators',
    title: 'Machine Operators',
    category: 'technicians',
    categoryLabel: 'Technicians & Trades',
    qualification: 'ITI / Diploma / Engineering',
    experience: '2 years',
    salary: '22K–60K / month',
  },
  {
    id: 'welder-3g-6g',
    title: 'Welder 3G & 6G',
    category: 'technicians',
    categoryLabel: 'Technicians & Trades',
    qualification: 'ITI / Diploma / Engineering',
    experience: '2 years',
    salary: '25K–45K / month',
  },
  {
    id: 'lmv-hmv-drivers',
    title: 'LMV & HMV Drivers',
    category: 'logistics-support',
    categoryLabel: 'Drivers, Hospitality & Support',
    qualification: '10th Pass / Fail',
    experience: '2 years',
    salary: '22K–45K / month',
    extraNote: 'License: Valid or Expired accepted',
  },
  {
    id: 'helpers-cleaners',
    title: 'Helpers / Cleaners',
    category: 'logistics-support',
    categoryLabel: 'Drivers, Hospitality & Support',
    qualification: '10th Pass / Fail',
    experience: 'Fresher / 2 years',
    salary: '15K–22K / month',
  },
  {
    id: 'office-boy-cashier',
    title: 'Office Boy / Cashier',
    category: 'logistics-support',
    categoryLabel: 'Drivers, Hospitality & Support',
    qualification: '10th Pass / Fail',
    experience: 'Fresher / 2 years',
    salary: '18K–24K / month',
  },
  {
    id: 'hotel-cook',
    title: 'Hotel Cook',
    category: 'logistics-support',
    categoryLabel: 'Drivers, Hospitality & Support',
    qualification: '10th Pass / Fail',
    experience: 'Fresher / 2 years',
    salary: '18K–32K / month',
  },
];

export const MANDATORY_DOCUMENTS = [
  {
    num: '01',
    title: 'Resume / Curriculum Vitae',
    requirement: 'Required',
    detail: 'Complete personal introduction detailing educational qualifications, technical skills, and career summary.',
  },
  {
    num: '02',
    title: 'Updated Passport',
    requirement: 'Mandatory',
    detail: 'A valid, up-to-date passport is mandatory prior to interview shortlisting and visa processing.',
  },
  {
    num: '03',
    title: 'Service Certifications',
    requirement: 'Experience Proof',
    detail: 'Official previous work experience and service certificates issued by prior employers.',
  },
];

export const SPECIALIZATION_SECTORS: SpecializationSector[] = [
  {
    id: 'oil-gas',
    name: 'Oil & Gas',
    group: 'engineering',
    groupLabel: 'Energy, MEP & Technical',
    summary:
      'Supplying certified engineers, supervisors, coded welders, and field operations specialists for upstream, midstream, and energy service operations.',
    keyRoles: ['Mechanical & Electrical Supervisors', '3G/6G Welders', 'Plant Operators'],
  },
  {
    id: 'mep-hvac',
    name: 'MEP & HVAC',
    group: 'engineering',
    groupLabel: 'Energy, MEP & Technical',
    summary:
      'Sourcing skilled Mechanical, Electrical, Plumbing, and HVAC technicians for industrial, commercial, and residential installation and AMC contracts across the GCC.',
    keyRoles: ['HVAC & MEP Supervisors', 'Electrical Technicians', 'Fire Fighting Technicians'],
  },
  {
    id: 'maintenance',
    name: 'Maintenance & MRO',
    group: 'engineering',
    groupLabel: 'Energy, MEP & Technical',
    summary:
      'Preventive and corrective maintenance specialists keeping building infrastructure, plant utilities, mechanical equipment, and electrical systems operating reliably.',
    keyRoles: ['Plant Maintenance Crew', 'MEP Service Techs', 'Facility Helpers'],
  },
  {
    id: 'petrochemical',
    name: 'Petrochemical',
    group: 'engineering',
    groupLabel: 'Energy, MEP & Technical',
    summary:
      'Technical and operational personnel equipped for capital-intensive petrochemical processing complexes, plant turnarounds, and safety-critical workflows.',
    keyRoles: ['Process Operators', 'Coded Welders', 'Safety & Fire Techs'],
  },
  {
    id: 'construction',
    name: 'Construction',
    group: 'industrial',
    groupLabel: 'Construction, Manufacturing & Logistics',
    summary:
      'Supporting modern infrastructure and civil construction firms with trade-tested supervisors, equipment operators, and site execution crews.',
    keyRoles: ['Civil Supervisors', 'Heavy Machine Operators', 'Site Helpers'],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    group: 'industrial',
    groupLabel: 'Construction, Manufacturing & Logistics',
    summary:
      'Production-floor operators, technicians, and quality supervisors for automotive, heavy machinery, industrial equipment, and consumer manufacturing plants.',
    keyRoles: ['CNC & Machine Operators', 'Mechanical Supervisors', 'Assembly Techs'],
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    group: 'industrial',
    groupLabel: 'Construction, Manufacturing & Logistics',
    summary:
      'End-to-end fleet, port, warehousing, distribution, and inventory personnel ensuring reliable movement of freight across international trade corridors.',
    keyRoles: ['LMV & HMV Drivers', 'Warehouse Coordinators', 'Inventory Support'],
  },
  {
    id: 'fmcg',
    name: 'FMCG',
    group: 'industrial',
    groupLabel: 'Construction, Manufacturing & Logistics',
    summary:
      'Workforce supply spanning food & beverage processing, packaged goods production, retail merchandising, cashiers, and regional distribution.',
    keyRoles: ['Cashiers & Retail Staff', 'Packaging Operators', 'Distribution Drivers'],
  },
  {
    id: 'catering',
    name: 'Catering',
    group: 'hospitality-health',
    groupLabel: 'Hospitality, Catering & Healthcare',
    summary:
      'Industrial camp catering, corporate food service, and culinary teams trained in high-volume hygiene, kitchen execution, and multinational meal standards.',
    keyRoles: ['Catering Cooks', 'Kitchen Helpers', 'Food Service Staff'],
  },
  {
    id: 'hotel',
    name: 'Hotel Operations',
    group: 'hospitality-health',
    groupLabel: 'Hospitality, Catering & Healthcare',
    summary:
      'Front-office, housekeeping, food & beverage, and culinary staff supporting international hotels and resorts across tourist and business hubs.',
    keyRoles: ['Hotel Cooks', 'Housekeeping Cleaners', 'Front Office Support'],
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    group: 'hospitality-health',
    groupLabel: 'Hospitality, Catering & Healthcare',
    summary:
      'Courteous, service-oriented hospitality professionals screened for customer etiquette, attitude, and international restaurant and resort standards.',
    keyRoles: ['F&B Service Staff', 'Stewards & Cashiers', 'Guest Support'],
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    group: 'hospitality-health',
    groupLabel: 'Hospitality, Catering & Healthcare',
    summary:
      'Qualified support and allied personnel serving hospitals, healthcare facilities, medical equipment logistics, and clinical support environments.',
    keyRoles: ['Facility Cleaners', 'Support Attendants', 'Medical Logistics Staff'],
  },
];

export const DESTINATION_MARKETS: MarketCountry[] = [
  {
    name: 'Dubai (UAE)',
    region: 'GCC',
    focus: 'Big Four consultancies, banking, MEP, construction, hospitality & logistics',
    highlight: 'Primary GCC Hub',
  },
  {
    name: 'Saudi Arabia',
    region: 'GCC',
    focus: 'Oil & gas, petrochemical, infrastructure construction & industrial plants',
    highlight: 'High-Volume GCC Market',
  },
  {
    name: 'Qatar',
    region: 'GCC',
    focus: 'Energy engineering, MEP/HVAC maintenance, civil projects & hospitality',
    highlight: 'Active GCC Corridor',
  },
  {
    name: 'Kuwait',
    region: 'GCC',
    focus: 'Petrochemical, maintenance MRO, trading houses & commercial retail',
    highlight: 'Active GCC Corridor',
  },
  {
    name: 'Oman',
    region: 'GCC',
    focus: 'Manufacturing, industrial zones, utilities, catering & hotel operations',
    highlight: 'Longstanding Partner Network',
  },
  {
    name: 'Bahrain',
    region: 'GCC',
    focus: 'Financial sector support, industrial maintenance & hospitality services',
    highlight: 'Active GCC Corridor',
  },
  {
    name: 'Europe',
    region: 'Europe',
    focus: 'Skilled technical trades, logistics operations & hospitality placements',
    highlight: 'International Expansion Corridor',
  },
  {
    name: 'Malaysia',
    region: 'Asia',
    focus: 'Manufacturing, hospitality, service operations & industrial trades',
    highlight: 'Southeast Asia Corridor',
  },
  {
    name: 'Maldives',
    region: 'Asia',
    focus: 'Resort hospitality, hotel culinary teams, MEP maintenance & logistics',
    highlight: 'Hospitality & Resort Hub',
  },
];

export const ABOUT_CONTENT = {
  overviewHeading:
    'A forward-looking HR consultancy built on vision, precision sourcing, and ethical delivery.',
  overviewParagraphs: [
    'AL SKY Overseas Recruitment Consultants is a forward-looking HR consultancy provider built on far-sighted vision, comprehensive workforce solutions, and disciplined execution that sets us apart in international recruitment.',
    'With specialized teams spanning client servicing, research, recruitment advertising, talent attraction, and legal & documentation handling, we anticipate complex client requirements early and deliver dependable outcomes for organizations worldwide.',
    'Across the Middle East — from Dubai to Oman — we have supported leading organizations including Big Four consultancies, major banks, manufacturing plants, and trading houses with prompt service and strict commitment to timelines.',
  ],
  vision:
    'Our vision is to become a top-ranked resource for quality manpower from India, equally admired by job aspirants and business establishments across the globe for promoting ethical, reliable, and transparent recruitment processes. We commit to delivering customized, cost-effective solutions that give organizations a measurable edge.',
  mission:
    'Our mission is to build a trusted platform where business establishments across the globe and skilled job aspirants connect to achieve mutually beneficial results. We commit to identifying the right talent after thoroughly understanding individual skills and career goals, helping candidates secure rightful opportunities abroad.',
  founderQuote:
    'I remember the very moment when my company, at the time a local staffing agency, started gaining experience in overseas employment. The entire team and I were more than eager to help our client, and we quickly discovered a completely new opportunity. This experience became the foundation of our mission to provide first-rate global employment services. My personal dream was to build a global company. Now, by fulfilling our clients’ needs with their satisfaction as they expand globally, I am fulfilling that dream. If you aspire to become a global player and need global talent to help you achieve your international goals, you have come to the right place.',
};
