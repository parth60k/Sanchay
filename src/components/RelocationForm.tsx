import React, { useState, useEffect } from 'react';
import { Navigation, Check, X, Info } from 'lucide-react';
import type { Transition } from '../types/passport';

interface RelocationFormProps {
  initialData?: Transition | null;
  onSave: (trans: Transition) => void;
  onCancel: () => void;
}

export const RelocationForm: React.FC<RelocationFormProps> = ({
  initialData,
  onSave,
  onCancel,
}) => {
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [date, setDate] = useState('');
  const [explanation, setExplanation] = useState('');
  const [activityDuringBreak, setActivityDuringBreak] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    if (initialData) {
      setFromLocation(initialData.fromLocation || '');
      setToLocation(initialData.toLocation || '');
      setDate(initialData.date || '');
      setExplanation(initialData.explanation || '');
      setActivityDuringBreak(initialData.activityDuringBreak || '');
    } else {
      setFromLocation('');
      setToLocation('');
      setDate('');
      setExplanation('');
      setActivityDuringBreak('');
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!toLocation.trim()) {
      setError('Please enter the destination location.');
      return;
    }
    if (!date.trim()) {
      setError('Please specify the transition timeframe (e.g. "Summer 2022" or "Jan – Jul 2023").');
      return;
    }

    setError('');
    onSave({
      id: initialData?.id || `trans-${Date.now()}`,
      fromLocation: fromLocation.trim() || undefined,
      toLocation: toLocation.trim(),
      date: date.trim(),
      explanation: explanation.trim() || undefined,
      activityDuringBreak: activityDuringBreak.trim() || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-relocation-tint/70 border border-relocation-line rounded-xl p-5 sm:p-6 shadow-xs">
      <div className="flex items-center gap-2 mb-3 pb-3 border-b border-relocation-line">
        <div className="w-7 h-7 rounded-md bg-white border border-relocation-line text-relocation flex items-center justify-center">
          <Navigation className="w-3.5 h-3.5" />
        </div>
        <div>
          <h3 className="font-serif font-semibold text-ink text-base">
            {initialData ? 'Edit Relocation Context' : 'Add Relocation / Transition Context'}
          </h3>
          <p className="text-[11px] text-relocation font-mono">
            Framing career breaks as intentional transitions, not blank gaps
          </p>
        </div>
      </div>

      <div className="mb-4 p-3 rounded-lg bg-white/80 border border-relocation-line/60 flex items-start gap-2.5 text-xs text-muted leading-relaxed">
        <Info className="w-4 h-4 text-relocation shrink-0 mt-0.5" />
        <p>
          State changes and relocations are natural parts of military family life. Explaining this context gives hiring managers clarity and confidence without requiring any sensitive unit or deployment details.
        </p>
      </div>

      {error && (
        <div className="mb-4 p-2.5 rounded-md bg-red-50 border border-red-200 text-red-700 text-xs">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
            Origin Location (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Norfolk, VA"
            value={fromLocation}
            onChange={(e) => setFromLocation(e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-lg border border-relocation-line bg-white focus:outline-none focus:border-relocation focus:ring-1 focus:ring-relocation"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
            Destination Location *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Colorado Springs, CO"
            value={toLocation}
            onChange={(e) => setToLocation(e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-lg border border-relocation-line bg-white focus:outline-none focus:border-relocation focus:ring-1 focus:ring-relocation"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
            Transition Timeframe *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Jan 2023 – Jul 2023, or Summer 2021"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-lg border border-relocation-line bg-white focus:outline-none focus:border-relocation focus:ring-1 focus:ring-relocation"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
            Transition Context / Reason
          </label>
          <textarea
            rows={2}
            placeholder="e.g. Inter-state military family relocation across duty stations following service orders."
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-lg border border-relocation-line bg-white focus:outline-none focus:border-relocation focus:ring-1 focus:ring-relocation resize-y"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
            Professional Activities During This Period (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Completed PMP certification; freelance operational consulting; community advisory"
            value={activityDuringBreak}
            onChange={(e) => setActivityDuringBreak(e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-lg border border-relocation-line bg-white focus:outline-none focus:border-relocation focus:ring-1 focus:ring-relocation"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 mt-5 pt-4 border-t border-relocation-line">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-muted hover:text-ink transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-relocation text-white text-xs sm:text-sm font-medium hover:bg-relocation/90 transition-colors cursor-pointer shadow-2xs"
        >
          <Check className="w-3.5 h-3.5" />
          {initialData ? 'Update Relocation' : 'Save Relocation'}
        </button>
      </div>
    </form>
  );
};
