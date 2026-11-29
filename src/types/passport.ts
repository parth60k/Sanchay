export interface Profile {
  fullName: string;
  headline: string;
  email?: string;
  currentLocation?: string;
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
  startDate: string; // e.g. "2023-08" or "Aug 2023"
  endDate?: string;   // e.g. "Present" or "2024-05"
  description?: string;
  highlights?: string[];
}

export interface Transition {
  id: string;
  fromLocation?: string;
  toLocation: string;
  date: string; // e.g. "2022-06" or "Summer 2022"
  explanation?: string;
  activityDuringBreak?: string; // e.g., "Remote freelancing, certification, community coordination"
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
