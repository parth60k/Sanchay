import type { Passport } from '../types/passport';

export const ANANYA_SHARMA_PASSPORT: Passport = {
  id: 'passport-sample-ananya',
  profile: {
    fullName: 'Ananya Sharma',
    headline: 'HR & People Operations Professional',
    email: 'ananya.sharma@example.com',
    phone: '+91 90000 12345',
    nationality: 'Indian',
    currentLocation: 'Pune, Maharashtra, India',
    country: 'India',
    summary:
      'HR professional with experience in recruitment, employee engagement, operations and people management. Has navigated multiple family relocations while maintaining professional development and transferable skills.',
  },
  education: [
    {
      id: 'edu-ananya-1',
      qualification: 'Bachelor of Business Administration (BBA)',
      institution: 'Savitribai Phule Pune University, Pune',
      year: '2018',
    },
    {
      id: 'edu-ananya-2',
      qualification: 'HR Analytics Certification',
      institution: 'People Metrics Institute (Sample Credential)',
      year: '2023',
    },
    {
      id: 'edu-ananya-3',
      qualification: 'Advanced Microsoft Excel for Operations',
      institution: 'SkillBridge Learning India (Sample Credential)',
      year: '2022',
    },
    {
      id: 'edu-ananya-4',
      qualification: 'Talent Acquisition & Recruitment Certification',
      institution: 'HR Practice Council India (Sample Credential)',
      year: '2021',
    },
  ],
  experience: [
    {
      id: 'exp-ananya-4',
      role: 'Senior HR Operations Associate',
      organisation: 'Sahyadri Workforce Systems Pvt. Ltd.',
      location: 'Pune, Maharashtra, India',
      startDate: '03 Mar 2025',
      endDate: 'Present',
      description:
        'Employee lifecycle management, HR operations and process coordination across distributed teams, maintaining audit-ready onboarding and policy records.',
    },
    {
      id: 'exp-ananya-3',
      role: 'HR Consultant / Freelance People Operations',
      organisation: 'Independent HR Advisory',
      location: 'Jaipur, Rajasthan, India (Remote)',
      startDate: '01 Jul 2023',
      endDate: '10 Jan 2025',
      description:
        'Provided remote HR support, recruitment coordination and employee documentation workflows for growing regional teams during and after relocation.',
    },
    {
      id: 'exp-ananya-2',
      role: 'Talent Acquisition Specialist',
      organisation: 'Deccan Digital Services',
      location: 'Bengaluru, Karnataka, India',
      startDate: '10 Aug 2020',
      endDate: '30 Sep 2022',
      description:
        'Managed end-to-end recruitment, candidate screening and hiring coordination with department leads across technical and operations roles.',
    },
    {
      id: 'exp-ananya-1',
      role: 'HR Executive',
      organisation: 'Kalyani Precision Enterprises',
      location: 'Pune, Maharashtra, India',
      startDate: '12 Jun 2018',
      endDate: '28 Feb 2020',
      description:
        'Handled recruitment coordination, new-hire onboarding, attendance tracking and employee documentation compliance.',
    },
  ],
  transitions: [
    {
      id: 'trans-ananya-3',
      fromLocation: 'Jaipur, Rajasthan, India',
      toLocation: 'Pune, Maharashtra, India',
      date: '15 Jan 2025 – 28 Feb 2025',
      explanation:
        'Service-related family relocation to Pune. Wrapped up freelance consulting assignments and transitioned smoothly into full-time HR operations.',
      activityDuringBreak: 'Completed client handovers and refreshed HR operations documentation templates.',
    },
    {
      id: 'trans-ananya-2',
      fromLocation: 'Bengaluru, Karnataka, India',
      toLocation: 'Jaipur, Rajasthan, India',
      date: '15 Oct 2022 – 15 Jun 2023',
      explanation:
        'Career interruption due to family relocation and transition. Used this planned transition period for structured upskilling and independent professional development.',
      activityDuringBreak:
        'Completed HR Analytics certification, deepened Advanced Excel reporting skills, and prepared remote consulting workflows.',
    },
    {
      id: 'trans-ananya-1',
      fromLocation: 'Pune, Maharashtra, India',
      toLocation: 'Bengaluru, Karnataka, India',
      date: '01 Mar 2020 – 31 Jul 2020',
      explanation:
        'Service-related family relocation between cities. Transitioned from local HR executive work to specialised talent acquisition in Bengaluru.',
      activityDuringBreak: 'Structured interview coordination training and remote hiring process research.',
    },
  ],
  skills: [
    'Recruitment',
    'HR Operations',
    'Employee Engagement',
    'Documentation',
    'Microsoft Excel',
    'People Management',
    'Communication',
    'Remote Collaboration',
  ],
  updatedAt: '2026-11-29T08:00:00.000Z',
};

export const RIYA_VERMA_PASSPORT: Passport = {
  id: 'passport-sample-riya',
  profile: {
    fullName: 'Riya Verma',
    headline: 'Primary & Middle School Educator | Curriculum Coordinator',
    email: 'riya.verma@example.com',
    phone: '+91 90000 23456',
    nationality: 'Indian',
    currentLocation: 'Lucknow, Uttar Pradesh, India',
    country: 'India',
    summary:
      'Education professional with 7+ years of experience in classroom instruction, curriculum planning, student assessment and parent engagement across multiple Indian cities. Maintained professional continuity through online tutoring and curriculum development during family relocations.',
  },
  education: [
    {
      id: 'edu-riya-1',
      qualification: 'Bachelor of Education (B.Ed.)',
      institution: 'University of Delhi, New Delhi',
      year: '2017',
    },
    {
      id: 'edu-riya-2',
      qualification: 'B.A. (Hons.) in English',
      institution: 'University of Delhi, New Delhi',
      year: '2015',
    },
    {
      id: 'edu-riya-3',
      qualification: 'Certificate in Educational Technology & Blended Learning',
      institution: 'National Teachers Training Forum (Sample Credential)',
      year: '2022',
    },
    {
      id: 'edu-riya-4',
      qualification: 'Inclusive Pedagogy & Classroom Assessment Certificate',
      institution: 'Centre for Learning Practice (Sample Credential)',
      year: '2021',
    },
  ],
  experience: [
    {
      id: 'exp-riya-3',
      role: 'Academic Coordinator & Senior Educator',
      organisation: 'Gomti Valley Senior Secondary School',
      location: 'Lucknow, Uttar Pradesh, India',
      startDate: '03 Apr 2023',
      endDate: 'Present',
      description:
        'Coordinates middle-school English curriculum, faculty lesson planning, formative assessments and parent-teacher communication across 12 classrooms.',
    },
    {
      id: 'exp-riya-2',
      role: 'Middle School English & Social Studies Teacher',
      organisation: 'Marwar Public Academy',
      location: 'Jodhpur, Rajasthan, India',
      startDate: '01 Jul 2019',
      endDate: '30 Apr 2022',
      description:
        'Delivered interactive classroom instruction for Classes 5–8, transitioned lessons to hybrid online formats during 2020–2021, and mentored junior teachers.',
    },
    {
      id: 'exp-riya-1',
      role: 'Primary School Teacher',
      organisation: 'Shivalik Heritage School',
      location: 'Ambala, Haryana, India',
      startDate: '12 Jun 2017',
      endDate: '30 Mar 2019',
      description:
        'Taught foundational English and environmental studies, designed weekly reading clubs and maintained structured student progress portfolios.',
    },
  ],
  transitions: [
    {
      id: 'trans-riya-2',
      fromLocation: 'Jodhpur, Rajasthan, India',
      toLocation: 'Lucknow, Uttar Pradesh, India',
      date: '15 May 2022 – 20 Mar 2023',
      explanation:
        'Career interruption due to service-related family relocation and academic calendar transition. Focused on educational technology upskilling and community literacy work.',
      activityDuringBreak:
        'Completed Blended Learning certification, conducted remote remedial English tutoring, and volunteered in neighbourhood reading circles.',
    },
    {
      id: 'trans-riya-1',
      fromLocation: 'Ambala, Haryana, India',
      toLocation: 'Jodhpur, Rajasthan, India',
      date: '05 Apr 2019 – 20 Jun 2019',
      explanation:
        'Family relocation between academic sessions. Aligned teaching portfolio with new state board syllabus prior to joining school faculty in Jodhpur.',
      activityDuringBreak: 'Prepared digital lesson plans and reading assessment rubrics.',
    },
  ],
  skills: [
    'Curriculum Planning',
    'Classroom Instruction',
    'Student Assessment',
    'Online & Blended Teaching',
    'Parent-Teacher Communication',
    'Academic Coordination',
    'Inclusive Pedagogy',
    'Lesson Documentation',
  ],
  updatedAt: '2026-11-29T08:00:00.000Z',
};

export const MEERA_NAIR_PASSPORT: Passport = {
  id: 'passport-sample-meera',
  profile: {
    fullName: 'Meera Nair',
    headline: 'Finance & Accounting Professional | GST, Compliance & Reporting',
    email: 'meera.nair@example.com',
    phone: '+91 90000 34567',
    nationality: 'Indian',
    currentLocation: 'Kochi, Kerala, India',
    country: 'India',
    summary:
      'Accounting and finance specialist experienced in general ledger maintenance, GST compliance, payroll processing and financial reconciliation. Maintained professional continuity across family relocations by combining corporate finance roles with remote accounting advisory.',
  },
  education: [
    {
      id: 'edu-meera-1',
      qualification: 'Master of Commerce (M.Com.) in Finance',
      institution: 'Mahatma Gandhi University, Kottayam',
      year: '2016',
    },
    {
      id: 'edu-meera-2',
      qualification: 'Bachelor of Commerce (B.Com.)',
      institution: 'University of Kerala, Thiruvananthapuram',
      year: '2014',
    },
    {
      id: 'edu-meera-3',
      qualification: 'GST Compliance & Indirect Tax Certification',
      institution: 'Institute of Practical Accounting (Sample Credential)',
      year: '2022',
    },
    {
      id: 'edu-meera-4',
      qualification: 'Tally Prime & Financial Reconciliation Specialist',
      institution: 'FinSkills India (Sample Credential)',
      year: '2020',
    },
  ],
  experience: [
    {
      id: 'exp-meera-3',
      role: 'Senior Finance Associate (Hybrid / Remote)',
      organisation: 'Backwater FinServe Advisors',
      location: 'Kochi, Kerala, India',
      startDate: '02 May 2023',
      endDate: 'Present',
      description:
        'Manages monthly close, GST reconciliations, vendor payables and MIS reporting for small and mid-sized business clients in a hybrid work setup.',
    },
    {
      id: 'exp-meera-2',
      role: 'Accounts & Compliance Specialist',
      organisation: 'Konkan Mercantile Services Pvt. Ltd.',
      location: 'Mumbai, Maharashtra, India',
      startDate: '16 Sep 2019',
      endDate: '30 Jun 2022',
      description:
        'Handled monthly GST returns, TDS filings, bank reconciliations and statutory audit schedules across regional branch accounts.',
    },
    {
      id: 'exp-meera-1',
      role: 'Junior Accounts Executive',
      organisation: 'Coromandel Logistics & Trading',
      location: 'Visakhapatnam, Andhra Pradesh, India',
      startDate: '04 Jul 2016',
      endDate: '31 May 2019',
      description:
        'Maintained day-to-day vouchers, accounts receivable tracking, payroll sheets and Tally ledger entries.',
    },
  ],
  transitions: [
    {
      id: 'trans-meera-2',
      fromLocation: 'Mumbai, Maharashtra, India',
      toLocation: 'Kochi, Kerala, India',
      date: '15 Jul 2022 – 15 Apr 2023',
      explanation:
        'Career interruption during service-related family relocation to Kochi. Dedicated time to regulatory tax certification and remote bookkeeping support.',
      activityDuringBreak:
        'Completed GST Compliance & Indirect Tax certification and provided remote bookkeeping support to two small businesses.',
    },
    {
      id: 'trans-meera-1',
      fromLocation: 'Visakhapatnam, Andhra Pradesh, India',
      toLocation: 'Mumbai, Maharashtra, India',
      date: '05 Jun 2019 – 05 Sep 2019',
      explanation:
        'Family relocation across coastal cities. Transitioned smoothly into corporate accounts compliance in Mumbai.',
      activityDuringBreak: 'Completed Tally Prime workflow refresher and statutory compliance reading.',
    },
  ],
  skills: [
    'Financial Accounting',
    'GST Compliance & Filing',
    'Tally Prime',
    'Payroll Processing',
    'Accounts Reconciliation',
    'Audit Documentation',
    'Microsoft Excel',
    'Remote Bookkeeping',
  ],
  updatedAt: '2026-11-29T08:00:00.000Z',
};

export interface SampleProfileOption {
  id: string;
  label: string;
  roleTag: string;
  passport: Passport;
}

export const SAMPLE_PROFILES: SampleProfileOption[] = [
  {
    id: ANANYA_SHARMA_PASSPORT.id,
    label: 'Ananya Sharma',
    roleTag: 'HR & People Operations',
    passport: ANANYA_SHARMA_PASSPORT,
  },
  {
    id: RIYA_VERMA_PASSPORT.id,
    label: 'Riya Verma',
    roleTag: 'Teacher / Education',
    passport: RIYA_VERMA_PASSPORT,
  },
  {
    id: MEERA_NAIR_PASSPORT.id,
    label: 'Meera Nair',
    roleTag: 'Finance / Accounting',
    passport: MEERA_NAIR_PASSPORT,
  },
];

export const SAMPLE_PASSPORT: Passport = ANANYA_SHARMA_PASSPORT;

export function isSamplePassportId(id?: string): boolean {
  return SAMPLE_PROFILES.some((s) => s.id === id);
}

export const EMPTY_PASSPORT: Passport = {
  id: 'passport-user-01',
  profile: {
    fullName: '',
    headline: '',
    email: '',
    phone: '',
    nationality: '',
    currentLocation: '',
    country: 'India',
    summary: '',
  },
  education: [],
  experience: [],
  transitions: [],
  skills: [],
  updatedAt: new Date().toISOString(),
};
