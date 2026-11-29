import type { Passport } from '../types/passport';
import { SAMPLE_PASSPORT, EMPTY_PASSPORT } from './sampleData';

export const STORAGE_KEY = 'career_continuity_passport_v1';

export function loadPassport(): { passport: Passport; isSample: boolean } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { passport: SAMPLE_PASSPORT, isSample: true };
    }
    const parsed = JSON.parse(raw);
    if (parsed && parsed.profile && Array.isArray(parsed.experience)) {
      return { passport: parsed, isSample: false };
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

export function resetToSample(): Passport {
  const sample = { ...SAMPLE_PASSPORT, updatedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
  } catch (err) {
    console.warn('Failed to reset passport in localStorage:', err);
  }
  return sample;
}

export function clearToBlank(): Passport {
  const blank = {
    ...EMPTY_PASSPORT,
    id: `passport-${Date.now()}`,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(blank));
  } catch (err) {
    console.warn('Failed to clear passport in localStorage:', err);
  }
  return blank;
}
