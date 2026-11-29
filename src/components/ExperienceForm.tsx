import React, { useState, useEffect } from 'react';
import { Briefcase, Check, X } from 'lucide-react';
import type { Experience } from '../types/passport';

interface ExperienceFormProps {
  initialData?: Experience | null;
  onSave: (exp: Experience) => void;
  onCancel: () => void;
}

export const ExperienceForm: React.FC<ExperienceFormProps> = ({
  initialData,
  onSave,
  onCancel,
}) => {
  const [role, setRole] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isCurrent, setIsCurrent] = useState(false);
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    if (initialData) {
      setRole(initialData.role || '');
      setOrganisation(initialData.organisation || '');
      setLocation(initialData.location || '');
      setStartDate(initialData.startDate || '');
      setEndDate(initialData.endDate || '');
      setIsCurrent(initialData.endDate?.toLowerCase() === 'present');
      setDescription(initialData.description || '');
    } else {
      setRole('');
      setOrganisation('');
      setLocation('');
      setStartDate('');
      setEndDate('');
      setIsCurrent(false);
      setDescription('');
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role.trim()) {
      setError('Please enter a role or job title.');
      return;
    }
    if (!organisation.trim()) {
      setError('Please enter an organization or company name.');
      return;
    }
    if (!startDate.trim()) {
      setError('Please specify a start date (e.g. "03 Mar 2025").');
      return;
    }

    setError('');
    onSave({
      id: initialData?.id || `exp-${Date.now()}`,
      role: role.trim(),
      organisation: organisation.trim(),
      location: location.trim() || undefined,
      startDate: startDate.trim(),
      endDate: isCurrent ? 'Present' : endDate.trim() || undefined,
      description: description.trim() || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-surface border border-line rounded-xl p-5 sm:p-6 shadow-xs">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-line">
        <div className="w-7 h-7 rounded-md bg-brand-tint text-brand flex items-center justify-center">
          <Briefcase className="w-3.5 h-3.5" />
        </div>
        <h3 className="font-serif font-semibold text-ink text-base">
          {initialData ? 'Edit Work Experience' : 'Add Work Experience'}
        </h3>
      </div>

      {error && (
        <div className="mb-4 p-2.5 rounded-md bg-red-50 border border-red-200 text-red-700 text-xs">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
            Role / Job Title *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Senior HR Operations Associate"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
            Organisation / Company *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Sahyadri Workforce Systems Pvt. Ltd."
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
            Location (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Pune, Maharashtra, India (or Remote)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
          />
        </div>

        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
                Start Date *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 03 Mar 2025"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
                End Date
              </label>
              <input
                type="text"
                disabled={isCurrent}
                placeholder={isCurrent ? 'Present' : 'e.g. 28 Feb 2020'}
                value={isCurrent ? '' : endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand disabled:opacity-50"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-muted">
            <input
              type="checkbox"
              checked={isCurrent}
              onChange={(e) => setIsCurrent(e.target.checked)}
              className="rounded border-line text-brand focus:ring-brand"
            />
            <span>I currently work in this role</span>
          </label>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
            Key Responsibilities & Achievements
          </label>
          <textarea
            rows={3}
            placeholder="Briefly describe your impact, leadership, or core achievements..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand resize-y"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 mt-5 pt-4 border-t border-line">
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
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-brand text-white text-xs sm:text-sm font-medium hover:bg-brand-dark transition-colors cursor-pointer shadow-2xs"
        >
          <Check className="w-3.5 h-3.5" />
          {initialData ? 'Update Experience' : 'Save Experience'}
        </button>
      </div>
    </form>
  );
};
