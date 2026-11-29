import React from 'react';
import { Printer, MapPin, Mail, Phone, Globe, Award, CheckCircle2 } from 'lucide-react';
import type { Passport } from '../types/passport';
import { CareerTimeline } from './CareerTimeline';
import { formatIndianDate } from '../lib/dateUtils';
import { isSamplePassportId } from '../lib/sampleData';

interface PassportPreviewProps {
  passport: Passport;
  onEditSection?: (section: string) => void;
}

export const PassportPreview: React.FC<PassportPreviewProps> = ({ passport }) => {
  const { profile, education, experience, transitions, skills } = passport;
  const isSample = isSamplePassportId(passport.id);

  const locationDisplay = (() => {
    const loc = profile.currentLocation?.trim();
    const country = profile.country?.trim();
    if (loc && country && !loc.toLowerCase().includes(country.toLowerCase())) {
      return `${loc}, ${country}`;
    }
    return loc || country || '';
  })();

  const hasContactRow = Boolean(
    locationDisplay || profile.phone || profile.email || profile.nationality
  );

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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-brand pb-6 mb-8">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono font-semibold tracking-widest text-brand uppercase mb-1.5">
              <span>CAREER CONTINUITY PASSPORT</span>
              <span className="text-faint">&bull;</span>
              <span>{isSample ? 'FICTIONAL SAMPLE PROFILE' : 'PORTABLE PROFESSIONAL RECORD'}</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-ink">
              {profile.fullName || 'Untitled Profile'}
            </h1>
            <p className="text-sm sm:text-base text-brand font-medium mt-1">
              {profile.headline || 'Professional Headline'}
            </p>
          </div>

          <div className="sm:text-right shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-tint border border-brand/20 text-brand text-xs font-mono font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Self-Declared Career Record
            </span>
            <p className="text-[11px] text-muted font-mono mt-1">
              Updated: {formatIndianDate(passport.updatedAt)}
            </p>
          </div>
        </div>

        {/* Contact Info Row */}
        {hasContactRow && (
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-muted pb-6 border-b border-line mb-8">
            {locationDisplay && (
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-faint shrink-0" />
                <span>
                  Location: <strong className="text-ink font-medium">{locationDisplay}</strong>
                </span>
              </div>
            )}
            {profile.phone && (
              <div className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-faint shrink-0" />
                <span>{profile.phone}</span>
              </div>
            )}
            {profile.email && (
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-faint shrink-0" />
                <span>{profile.email}</span>
              </div>
            )}
            {profile.nationality && (
              <div className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-faint shrink-0" />
                <span>Nationality: <strong className="text-ink font-medium">{profile.nationality}</strong></span>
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
                Career Progression &amp; Transition History
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Chronological record of roles, remote engagements, and family relocation transitions.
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
                Education &amp; Professional Certifications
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

        {/* Core Skills & Transferable Competencies */}
        {skills.length > 0 && (
          <div className="passport-section">
            <div className="mb-4 pb-2 border-b border-line">
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-ink">
                Transferable Skills &amp; Core Competencies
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
            Career Continuity Passport &middot; Self-Declared Career Record
            {isSample ? ' (Fictional Sample Data)' : ''}
          </span>
          <span className="font-mono text-[11px]">
            Document ID: CCP-{passport.id.toUpperCase().slice(-8)}
          </span>
        </div>
      </div>
    </div>
  );
};
