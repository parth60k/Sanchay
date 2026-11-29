export interface Profile {
  fullName: string;
  headline: string;
  email?: string;
  phone?: string;
  nationality?: string;
  currentLocation?: string;
  country?: string;
  summary?: string;
}

export interface Education {
  id: string;
  qualification: string;
  institution: string;
  year?: string;
}

export interface Experience {
  id: string;
  role: string;
  organisation: string;
  location?: string;
  startDate: string; // e.g. "03 Mar 2025" or "2025-03"
  endDate?: string;   // e.g. "Present" or "28 Feb 2020"
  description?: string;
  highlights?: string[];
}

export interface Transition {
  id: string;
  fromLocation?: string;
  toLocation: string;
  date: string; // e.g. "15 Oct 2022 – 15 Jun 2023"
  explanation?: string;
  activityDuringBreak?: string;
}

export interface Passport {
  id: string;
  profile: Profile;
  education: Education[];
  experience: Experience[];
  skills: string[];
  transitions: Transition[];
  updatedAt: string;
}

export type TimelineItem =
  | {
      type: 'experience';
      id: string;
      dateKey: string;
      data: Experience;
    }
  | {
      type: 'transition';
      id: string;
      dateKey: string;
      data: Transition;
    };
