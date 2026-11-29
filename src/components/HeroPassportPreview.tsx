import React from 'react';
import { MapPin, Briefcase, Calendar, CheckCircle2, Navigation } from 'lucide-react';

export const HeroPassportPreview: React.FC = () => {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      {/* Decorative ambient subtle border offset */}
      <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-brand/10 via-olive/5 to-transparent blur-sm -z-10" />

      {/* Passport Document Card */}
      <div className="bg-surface rounded-xl border border-line shadow-sm overflow-hidden text-left transition-all">
        {/* Document Top Bar */}
        <div className="bg-subtle/80 px-4 sm:px-5 py-3 border-b border-line flex items-center justify-between text-xs font-mono text-muted">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand" />
            <span className="font-semibold text-ink">CAREER CONTINUITY PASSPORT</span>
          </div>
          <span className="bg-surface px-2 py-0.5 rounded border border-line text-[11px] text-muted">
            FICTIONAL SAMPLE
          </span>
        </div>

        {/* Profile Card Header */}
        <div className="p-4 sm:p-5 border-b border-line-subtle bg-surface">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-ink">
                  Maya Lin-Sterling
                </h3>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-olive-tint text-olive border border-olive/20 font-mono">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  Self-Declared
                </span>
              </div>
              <p className="text-xs sm:text-sm text-brand font-medium mt-0.5">
                Senior Program Manager &middot; Operations Lead
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-faint" />
                  Colorado Springs, CO
                </span>
                <span className="text-faint">&bull;</span>
                <span className="text-muted">2 Relocations &middot; 3 Cities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Unified Timeline Preview Snippet */}
        <div className="p-4 sm:p-5 bg-canvas/30 space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-wider text-muted font-semibold flex items-center justify-between">
            <span>Career Continuity Timeline</span>
            <span className="text-[10px] text-brand lowercase">contextualized flow</span>
          </div>

          <div className="space-y-3 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-line">
            {/* Experience Node 1 */}
            <div className="relative pl-8">
              <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-surface border-2 border-brand flex items-center justify-center">
                <Briefcase className="w-2 h-2 text-brand" />
              </div>
              <div className="bg-surface p-3 rounded-lg border border-line shadow-2xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-semibold text-ink">Senior Operations Manager</h4>
                    <p className="text-[11px] text-muted">Apex Health Solutions &middot; Remote / CO</p>
                  </div>
                  <span className="text-[10px] font-mono text-muted shrink-0 bg-subtle px-1.5 py-0.5 rounded">
                    2023 – Present
                  </span>
                </div>
              </div>
            </div>

            {/* Relocation Transition Node (The crucial difference) */}
            <div className="relative pl-8">
              <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-relocation-tint border-2 border-relocation flex items-center justify-center">
                <Navigation className="w-2 h-2 text-relocation" />
              </div>
              <div className="bg-relocation-tint/70 p-3 rounded-lg border border-relocation-line">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-2">
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-relocation font-medium text-xs">
                    <span className="font-semibold">Relocation & Transition:</span>
                    <span>Norfolk, VA → Colorado Springs, CO</span>
                  </div>
                  <span className="text-[10px] font-mono text-relocation font-semibold bg-white/80 px-1.5 py-0.5 rounded shrink-0 self-start">
                    Jan – Jul 2023
                  </span>
                </div>
                <p className="text-[11px] text-ink/80 mt-1 leading-relaxed">
                  Planned 6-month career break during family relocation. Earned Project Management Professional (PMP) certification during transition.
                </p>
              </div>
            </div>

            {/* Experience Node 2 */}
            <div className="relative pl-8">
              <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-surface border-2 border-muted flex items-center justify-center">
                <Briefcase className="w-2 h-2 text-muted" />
              </div>
              <div className="bg-surface p-3 rounded-lg border border-line shadow-2xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-semibold text-ink">Operations & Partnerships Lead</h4>
                    <p className="text-[11px] text-muted">Tidewater Literacy Alliance &middot; Norfolk, VA</p>
                  </div>
                  <span className="text-[10px] font-mono text-muted shrink-0 bg-subtle px-1.5 py-0.5 rounded">
                    2020 – 2022
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card Footer Badge */}
        <div className="px-4 py-2.5 bg-subtle border-t border-line flex items-center justify-between text-[11px] text-muted">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-faint" />
            Relocation context clearly articulated
          </span>
          <span className="font-mono text-[10px] text-brand font-medium">Portable Candidate Record</span>
        </div>
      </div>
    </div>
  );
};
