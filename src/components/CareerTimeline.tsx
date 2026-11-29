import React from 'react';
import { Briefcase, Navigation, MapPin, Trash2, Edit3, Calendar } from 'lucide-react';
import type { Experience, Transition } from '../types/passport';
import { buildTimeline } from '../lib/dateUtils';

interface CareerTimelineProps {
  experiences: Experience[];
  transitions: Transition[];
  interactive?: boolean;
  onEditExperience?: (exp: Experience) => void;
  onDeleteExperience?: (id: string) => void;
  onEditTransition?: (trans: Transition) => void;
  onDeleteTransition?: (id: string) => void;
}

export const CareerTimeline: React.FC<CareerTimelineProps> = ({
  experiences,
  transitions,
  interactive = false,
  onEditExperience,
  onDeleteExperience,
  onEditTransition,
  onDeleteTransition,
}) => {
  const items = buildTimeline(experiences, transitions);

  if (items.length === 0) {
    return (
      <div className="text-center py-10 px-4 border border-dashed border-line rounded-xl bg-surface/50 text-muted">
        <p className="text-sm">No career entries or transitions added yet.</p>
        <p className="text-xs text-faint mt-1">
          Add your work experience and relocation periods to generate your connected timeline.
        </p>
      </div>
    );
  }

  return (
    <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2.5 sm:before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-line">
      {items.map((item) => {
        if (item.type === 'experience') {
          const exp = item.data;
          return (
            <div key={`exp-${exp.id}`} className="relative group timeline-entry">
              {/* Timeline Node Icon */}
              <div className="absolute -left-6 sm:-left-8 top-1.5 w-6 h-6 rounded-full bg-surface border-2 border-brand flex items-center justify-center shadow-xs">
                <Briefcase className="w-3 h-3 text-brand" />
              </div>

              {/* Experience Card */}
              <div className="bg-surface border border-line rounded-lg p-4 sm:p-5 shadow-2xs hover:border-brand/40 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 mb-2">
                  <div>
                    <h4 className="font-semibold text-ink text-base">
                      {exp.role || 'Untitled Role'}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted mt-0.5">
                      <span className="font-medium text-brand">{exp.organisation}</span>
                      {exp.location && (
                        <>
                          <span className="text-faint">&bull;</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-faint" />
                            {exp.location}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-1 sm:mt-0">
                    <span className="font-mono text-xs font-medium text-muted bg-subtle px-2 py-0.5 rounded border border-line-subtle shrink-0">
                      {exp.startDate} &ndash; {exp.endDate || 'Present'}
                    </span>

                    {interactive && (
                      <div className="flex items-center gap-1 no-print">
                        {onEditExperience && (
                          <button
                            onClick={() => onEditExperience(exp)}
                            title="Edit experience"
                            className="p-1 text-muted hover:text-brand hover:bg-subtle rounded transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {onDeleteExperience && (
                          <button
                            onClick={() => onDeleteExperience(exp.id)}
                            title="Delete experience"
                            className="p-1 text-muted hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {exp.description && (
                  <p className="text-sm text-ink/85 leading-relaxed mt-2 whitespace-pre-line">
                    {exp.description}
                  </p>
                )}
              </div>
            </div>
          );
        }

        // Relocation / Transition Node
        const trans = item.data;
        return (
          <div key={`trans-${trans.id}`} className="relative group timeline-entry">
            {/* Timeline Node Icon */}
            <div className="absolute -left-6 sm:-left-8 top-1.5 w-6 h-6 rounded-full bg-relocation-tint border-2 border-relocation flex items-center justify-center shadow-xs">
              <Navigation className="w-3 h-3 text-relocation" />
            </div>

            {/* Relocation Card */}
            <div className="bg-relocation-tint/80 border border-relocation-line rounded-lg p-4 sm:p-5 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-4 mb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-relocation bg-white/90 px-2 py-0.5 rounded border border-relocation-line">
                    Relocation Context
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    {trans.fromLocation ? `${trans.fromLocation} → ` : 'Relocated to '}
                    {trans.toLocation}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-1 sm:mt-0">
                  <span className="font-mono text-xs font-semibold text-relocation bg-white/90 px-2 py-0.5 rounded border border-relocation-line shrink-0">
                    <span className="inline-block mr-1">
                      <Calendar className="w-3 h-3 inline text-relocation" />
                    </span>
                    {trans.date}
                  </span>

                  {interactive && (
                    <div className="flex items-center gap-1 no-print">
                      {onEditTransition && (
                        <button
                          onClick={() => onEditTransition(trans)}
                          title="Edit transition"
                          className="p-1 text-muted hover:text-relocation hover:bg-white/80 rounded transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {onDeleteTransition && (
                        <button
                          onClick={() => onDeleteTransition(trans.id)}
                          title="Delete transition"
                          className="p-1 text-muted hover:text-red-600 hover:bg-white/80 rounded transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {trans.explanation && (
                <p className="text-sm text-ink/90 leading-relaxed mt-2">
                  <span className="font-medium text-ink">Reason / Context:</span> {trans.explanation}
                </p>
              )}

              {trans.activityDuringBreak && (
                <div className="mt-2.5 pt-2 border-t border-relocation-line/60 flex flex-col sm:flex-row sm:items-start gap-0.5 sm:gap-1.5 text-xs text-ink/80">
                  <span className="font-semibold text-relocation shrink-0">Professional Activity:</span>
                  <span>{trans.activityDuringBreak}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
