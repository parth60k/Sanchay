import React from 'react';
import { Printer, MapPin, Mail, Award, CheckCircle2 } from 'lucide-react';
import type { Passport } from '../types/passport';
import { CareerTimeline } from './CareerTimeline';

interface PassportPreviewProps {
  passport: Passport;
  onEditSection?: (section: string) => void;
}

export const PassportPreview: React.FC<PassportPreviewProps> = ({ passport }) => {
  const { profile, education, experience, transitions, skills } = passport;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Top Action Bar (hidden on print) */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 bg-surface p-4 rounded-xl border border-line shadow-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span className="text-xs sm:text-sm font-medium text-ink">
            Live Passport Document Ready
          </span>
          <span className="text-xs text-muted font-mono hidden sm:inline">
            &middot; {experience.length} roles &middot; {transitions.length} transitions
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand text-white text-xs sm:text-sm font-medium hover:bg-brand-dark transition-colors cursor-pointer shadow-xs"
          >
            <Printer className="w-4 h-4" />
            <span>Print or Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Actual Printable Passport Document */}
      <div className="passport-document bg-surface border border-line rounded-xl shadow-sm p-6 sm:p-10 md:p-12 text-ink">
        {/* Document Header / Passport Badge */}
        <div className="flex items-center justify-between border-b-2 border-brand pb-6 mb-8">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono font-semibold tracking-widest text-brand uppercase mb-1.5">
              <span>CAREER CONTINUITY PASSPORT</span>
              <span className="text-faint">&bull;</span>
              <span>PORTABLE PROFESSIONAL RECORD</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-ink">
              {profile.fullName || 'Untitled Profile'}
            </h1>
            <p className="text-sm sm:text-base text-brand font-medium mt-1">
              {profile.headline || 'Professional Headline'}
            </p>
          </div>

          <div className="text-right hidden sm:block">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-tint border border-brand/20 text-brand text-xs font-mono font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Self-Declared Record
            </span>
            <p className="text-[11px] text-muted font-mono mt-1">
              Updated: {new Date(passport.updatedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Contact Info Row */}
        {(profile.currentLocation || profile.email) && (
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-muted pb-6 border-b border-line mb-8">
            {profile.currentLocation && (
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-faint shrink-0" />
                <span>Current Location: <strong className="text-ink font-medium">{profile.currentLocation}</strong></span>
              </div>
            )}
            {profile.email && (
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-faint shrink-0" />
                <span>{profile.email}</span>
              </div>
            )}
          </div>
        )}

        {/* Executive Summary */}
        {profile.summary && (
          <div className="mb-10 passport-section">
            <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-2.5">
              Professional Overview
            </h2>
            <p className="text-sm sm:text-base text-ink/90 leading-relaxed font-sans">
              {profile.summary}
            </p>
          </div>
        )}

        {/* Unified Career & Relocation Timeline */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-line">
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-ink">
                Career Progression & Transition History
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Chronological record of roles, remote positions, and duty station transitions.
              </p>
            </div>
          </div>

          <CareerTimeline experiences={experience} transitions={transitions} interactive={false} />
        </div>

        {/* Education & Credentials */}
        {education.length > 0 && (
          <div className="mb-10 passport-section">
            <div className="mb-4 pb-2 border-b border-line">
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-ink">
                Education & Professional Certifications
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {education.map((edu) => (
                <div key={edu.id} className="p-3.5 rounded-lg border border-line bg-canvas/30">
                  <div className="flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-ink">{edu.qualification}</h3>
                      <p className="text-xs text-muted">{edu.institution}</p>
                      {edu.year && <span className="text-[11px] font-mono text-faint">{edu.year}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Core Skills & Portable Competencies */}
        {skills.length > 0 && (
          <div className="passport-section">
            <div className="mb-4 pb-2 border-b border-line">
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-ink">
                Core Competencies & Portable Skills
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 rounded-md bg-subtle text-ink font-medium text-xs border border-line-subtle"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Document Footer Note */}
        <div className="mt-12 pt-6 border-t border-line text-xs text-faint flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            Career Continuity Passport &middot; Candidate Self-Declared Portable Record
          </span>
          <span className="font-mono text-[11px]">
            Document ID: CCP-{passport.id.toUpperCase().slice(-8)}
          </span>
        </div>
      </div>
    </div>
  );
};
