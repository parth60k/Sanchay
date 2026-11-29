import type { Passport } from '../types/passport';

export const SAMPLE_PASSPORT: Passport = {
  id: 'passport-sample-01',
  profile: {
    fullName: 'Maya Lin-Sterling',
    headline: 'Senior Program Manager & Cross-Functional Operations Lead',
    email: 'maya.linsterling@example.com',
    currentLocation: 'Colorado Springs, CO',
    summary:
      'Operations and program leader with 8+ years directing cross-functional initiatives across healthcare technology and educational nonprofits. Experienced in managing remote migrations, vendor partnerships, and workflow standardization across two regional family relocations. Skilled at rapidly establishing operational momentum in each new market.',
  },
  education: [
    {
      id: 'edu-1',
      qualification: 'B.A. in Organizational Communications',
      institution: 'University of California, San Diego',
      year: '2016',
    },
    {
      id: 'edu-2',
      qualification: 'Project Management Professional (PMP) Certification',
      institution: 'Project Management Institute (PMI)',
      year: '2023',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'Senior Operations Manager',
      organisation: 'Apex Health Solutions',
      location: 'Remote / Colorado Springs, CO',
      startDate: 'Aug 2023',
      endDate: 'Present',
      description:
        'Directed clinical workflow modernization across 14 outpatient centers, cutting onboarding friction by 32% and standardizing reporting protocols across 9 project leads.',
    },
    {
      id: 'exp-2',
      role: 'Operations & Partnerships Lead',
      organisation: 'Tidewater Literacy Alliance',
      location: 'Norfolk, VA',
      startDate: 'Mar 2020',
      endDate: 'Dec 2022',
      description:
        'Spearheaded digital migration for community learning programs serving 1,800+ families. Managed $420k in regional grant allocations with zero audit exceptions.',
    },
    {
      id: 'exp-3',
      role: 'Program Coordinator',
      organisation: 'Pacific Learning Collaborative',
      location: 'San Diego, CA',
      startDate: 'Jul 2016',
      endDate: 'Aug 2019',
      description:
        'Coordinated program delivery and stakeholder communications across 22 partner sites. Authored the organization’s first unified operating playbook.',
    },
  ],
  transitions: [
    {
      id: 'trans-1',
      fromLocation: 'Norfolk, VA',
      toLocation: 'Colorado Springs, CO',
      date: 'Jan 2023 – Jul 2023',
      explanation:
        'Planned 6-month career break during inter-state family relocation. Dedicated time to complete PMP certification and advise local nonprofits on operations.',
      activityDuringBreak: 'Completed PMP credential and volunteer operational consulting.',
    },
    {
      id: 'trans-2',
      fromLocation: 'San Diego, CA',
      toLocation: 'Norfolk, VA',
      date: 'Sep 2019 – Feb 2020',
      explanation:
        'Cross-country family relocation across duty stations. Maintained remote operational support contracts for Pacific non-profit clients.',
      activityDuringBreak: 'Independent workflow consulting during household transition.',
    },
  ],
  skills: [
    'Program Management',
    'Cross-Functional Leadership',
    'Remote Operations',
    'Process Optimization',
    'Stakeholder Communications',
    'Budget & Grant Administration',
    'Workflow Automation',
    'Vendor Relations',
    'Team Mentorship',
  ],
  updatedAt: new Date().toISOString(),
};

export const EMPTY_PASSPORT: Passport = {
  id: 'passport-user-01',
  profile: {
    fullName: '',
    headline: '',
    email: '',
    currentLocation: '',
    summary: '',
  },
  education: [],
  experience: [],
  transitions: [],
  skills: [],
  updatedAt: new Date().toISOString(),
};
