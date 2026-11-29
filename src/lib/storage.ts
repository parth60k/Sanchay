import type { Passport } from '../types/passport';
import { SAMPLE_PASSPORT, SAMPLE_PROFILES, EMPTY_PASSPORT } from './sampleData';

export const STORAGE_KEY = 'career_continuity_passport_v1';

export function loadPassport(): { passport: Passport; isSample: boolean } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { passport: SAMPLE_PASSPORT, isSample: true };
    }
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      // Replace legacy pre-localization sample ID so India-first default loads cleanly
      if (parsed.id === 'passport-sample-01') {
        return { passport: SAMPLE_PASSPORT, isSample: true };
      }

      const sanitized: Passport = {
        ...EMPTY_PASSPORT,
        ...parsed,
        profile: {
          ...EMPTY_PASSPORT.profile,
          ...(parsed.profile || {}),
        },
        education: Array.isArray(parsed.education) ? parsed.education : [],
        experience: Array.isArray(parsed.experience) ? parsed.experience : [],
        transitions: Array.isArray(parsed.transitions) ? parsed.transitions : [],
        skills: Array.isArray(parsed.skills) ? parsed.skills : [],
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      };
      return { passport: sanitized, isSample: false };
    }
  } catch (err) {
    console.warn('Failed to load passport from localStorage:', err);
  }
  return { passport: SAMPLE_PASSPORT, isSample: true };
}

export function savePassport(passport: Passport): boolean {
  try {
    const updated: Passport = {
      ...passport,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return true;
  } catch (err) {
    console.warn('Failed to save passport to localStorage:', err);
    return false;
  }
}

export function resetToSample(sampleId?: string): Passport {
  const found = sampleId
    ? SAMPLE_PROFILES.find((s) => s.id === sampleId)?.passport
    : undefined;
  const base = found || SAMPLE_PASSPORT;
  const sample: Passport = {
    ...base,
    profile: { ...base.profile },
    education: [...base.education],
    experience: [...base.experience],
    transitions: [...base.transitions],
    skills: [...base.skills],
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
  } catch (err) {
    console.warn('Failed to reset passport in localStorage:', err);
  }
  return sample;
}

export function clearToBlank(): Passport {
  const blank: Passport = {
    ...EMPTY_PASSPORT,
    profile: { ...EMPTY_PASSPORT.profile },
    id: `passport-user-${Date.now()}`,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(blank));
  } catch (err) {
    console.warn('Failed to clear passport in localStorage:', err);
  }
  return blank;
}
