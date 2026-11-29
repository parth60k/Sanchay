import React, { useState, useEffect } from 'react';
import {
  FileText,
  Eye,
  Plus,
  RotateCcw,
  Trash2,
  Check,
  Printer,
  Sparkles,
  GraduationCap,
  Wrench,
  ArrowLeft,
  Navigation,
} from 'lucide-react';
import type { Passport, Experience, Transition, Education } from '../types/passport';
import { loadPassport, savePassport, resetToSample, clearToBlank } from '../lib/storage';
import { SAMPLE_PROFILES, isSamplePassportId } from '../lib/sampleData';
import { CareerTimeline } from '../components/CareerTimeline';
import { ExperienceForm } from '../components/ExperienceForm';
import { RelocationForm } from '../components/RelocationForm';
import { PassportPreview } from '../components/PassportPreview';

interface PassportPageProps {
  onNavigateHome: () => void;
}

export const PassportPage: React.FC<PassportPageProps> = ({ onNavigateHome }) => {
  const [passport, setPassport] = useState<Passport>(() => loadPassport().passport);
  const [selectedSampleId, setSelectedSampleId] = useState<string>(() =>
    isSamplePassportId(passport.id) ? passport.id : SAMPLE_PROFILES[0].id
  );
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [notification, setNotification] = useState<string | null>(null);

  // Forms active states
  const [editingExperience, setEditingExperience] = useState<Experience | null | undefined>(undefined);
  const [editingTransition, setEditingTransition] = useState<Transition | null | undefined>(undefined);

  // Quick inputs
  const [newEduQual, setNewEduQual] = useState('');
  const [newEduInst, setNewEduInst] = useState('');
  const [newEduYear, setNewEduYear] = useState('');
  const [showEduForm, setShowEduForm] = useState(false);

  const [skillInput, setSkillInput] = useState('');

  // Auto-save on passport state change
  useEffect(() => {
    savePassport(passport);
  }, [passport]);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 3500);
  };

  // Profile field updates
  const handleProfileChange = (field: keyof Passport['profile'], value: string) => {
    setPassport((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: value,
      },
    }));
  };

  // Experience handlers
  const handleSaveExperience = (exp: Experience) => {
    setPassport((prev) => {
      const exists = prev.experience.some((item) => item.id === exp.id);
      const updated = exists
        ? prev.experience.map((item) => (item.id === exp.id ? exp : item))
        : [exp, ...prev.experience];
      return { ...prev, experience: updated };
    });
    setEditingExperience(undefined);
    showNotification('Work experience saved to your passport.');
  };

  const handleDeleteExperience = (id: string) => {
    if (window.confirm('Remove this work experience entry?')) {
      setPassport((prev) => ({
        ...prev,
        experience: prev.experience.filter((e) => e.id !== id),
      }));
      showNotification('Experience entry removed.');
    }
  };

  // Transition handlers
  const handleSaveTransition = (trans: Transition) => {
    setPassport((prev) => {
      const exists = prev.transitions.some((item) => item.id === trans.id);
      const updated = exists
        ? prev.transitions.map((item) => (item.id === trans.id ? trans : item))
        : [trans, ...prev.transitions];
      return { ...prev, transitions: updated };
    });
    setEditingTransition(undefined);
    showNotification('Relocation context saved to your timeline.');
  };

  const handleDeleteTransition = (id: string) => {
    if (window.confirm('Remove this relocation context entry?')) {
      setPassport((prev) => ({
        ...prev,
        transitions: prev.transitions.filter((t) => t.id !== id),
      }));
      showNotification('Relocation entry removed.');
    }
  };

  // Education handlers
  const handleAddEducation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEduQual.trim() || !newEduInst.trim()) return;

    const newEdu: Education = {
      id: `edu-${Date.now()}`,
      qualification: newEduQual.trim(),
      institution: newEduInst.trim(),
      year: newEduYear.trim() || undefined,
    };

    setPassport((prev) => ({
      ...prev,
      education: [...prev.education, newEdu],
    }));

    setNewEduQual('');
    setNewEduInst('');
    setNewEduYear('');
    setShowEduForm(false);
    showNotification('Education entry added.');
  };

  const handleDeleteEducation = (id: string) => {
    setPassport((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  // Skills handlers
  const handleAddSkill = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!skillInput.trim()) return;

    const tokens = skillInput
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    setPassport((prev) => {
      const merged = Array.from(new Set([...prev.skills, ...tokens]));
      return { ...prev, skills: merged };
    });

    setSkillInput('');
    showNotification('Skills updated.');
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setPassport((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove),
    }));
  };

  // Reset helpers
  const loadSelectedSample = (targetId: string) => {
    const targetOption = SAMPLE_PROFILES.find((s) => s.id === targetId) || SAMPLE_PROFILES[0];
    if (
      window.confirm(
        `Load fictional sample profile "${targetOption.label} (${targetOption.roleTag})"? Any custom edits in the current passport will be replaced.`
      )
    ) {
      const sample = resetToSample(targetOption.id);
      setPassport(sample);
      setSelectedSampleId(sample.id);
      setEditingExperience(undefined);
      setEditingTransition(undefined);
      showNotification(`Loaded fictional sample: ${targetOption.label}.`);
    }
  };

  const handleResetSample = () => {
    loadSelectedSample(selectedSampleId);
  };

  const handleClearBlank = () => {
    if (window.confirm('Clear all fields to start your own blank passport?')) {
      const blank = clearToBlank();
      setPassport(blank);
      setEditingExperience(undefined);
      setEditingTransition(undefined);
      showNotification('Blank starter passport initialized.');
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Controls Bar (Hidden during Print) */}
      <div className="no-print pt-4 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-line">
        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line bg-surface text-xs sm:text-sm font-medium text-muted hover:text-ink hover:bg-subtle transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-ink leading-tight">
              {activeTab === 'edit' ? 'Career Passport Editor' : 'Passport Preview & Print'}
            </h1>
            <p className="text-xs text-muted">
              {activeTab === 'edit'
                ? isSamplePassportId(passport.id)
                  ? 'Viewing fictional Indian sample profile. Edit any field, switch samples, or click Clear Blank.'
                  : 'Changes are automatically saved to your browser session.'
                : 'Formatted as a candidate document ready to print or save as PDF.'}
            </p>
          </div>
        </div>

        {/* Tab & Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Editor / Preview Segmented Switch */}
          <div className="inline-flex rounded-lg border border-line bg-subtle p-1 text-xs font-medium">
            <button
              onClick={() => setActiveTab('edit')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                activeTab === 'edit'
                  ? 'bg-white text-ink shadow-2xs font-semibold'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Editor</span>
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                activeTab === 'preview'
                  ? 'bg-white text-ink shadow-2xs font-semibold'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview & Print</span>
            </button>
          </div>

          {/* Quick Print Button */}
          {activeTab === 'preview' && (
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-brand text-white text-xs sm:text-sm font-medium hover:bg-brand-dark transition-colors cursor-pointer shadow-xs"
            >
              <Printer className="w-4 h-4" />
              <span>Print PDF</span>
            </button>
          )}

          {/* Fictional Sample Profile Switcher & Reset Actions */}
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2 py-1">
            <Sparkles className="w-3.5 h-3.5 text-brand shrink-0" />
            <select
              aria-label="Select fictional sample profile"
              value={selectedSampleId}
              onChange={(e) => {
                const nextId = e.target.value;
                setSelectedSampleId(nextId);
                loadSelectedSample(nextId);
              }}
              className="text-xs font-medium text-ink bg-transparent focus:outline-none cursor-pointer pr-1"
            >
              {SAMPLE_PROFILES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label} ({s.roleTag})
                </option>
              ))}
            </select>
            <button
              onClick={handleResetSample}
              title="Reload selected fictional sample"
              className="px-2 py-1 rounded bg-brand-tint text-brand text-[11px] font-medium hover:bg-brand hover:text-white transition-colors cursor-pointer shrink-0"
            >
              Load Sample
            </button>
          </div>

          <button
            onClick={handleClearBlank}
            title="Clear all fields"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-line bg-surface text-xs font-medium text-muted hover:text-red-600 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Clear Blank</span>
          </button>
        </div>
      </div>

      {/* Floating Save Notification */}
      {notification && (
        <div className="no-print fixed bottom-6 right-6 z-50 bg-ink text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* VIEW A: PREVIEW TAB */}
      {activeTab === 'preview' ? (
        <PassportPreview passport={passport} />
      ) : (
        /* VIEW B: EDITOR TAB */
        <div className="max-w-4xl mx-auto space-y-10 text-left no-print">
          {/* SECTION 1: PERSONAL & CONTACT INFORMATION */}
          <section className="bg-surface border border-line rounded-xl p-5 sm:p-7 shadow-2xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h2 className="font-serif text-lg font-semibold text-ink">
                1. Personal & Professional Profile
              </h2>
              <span className="text-[11px] font-mono text-muted uppercase">Core Identity</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ananya Sharma"
                  value={passport.profile.fullName}
                  onChange={(e) => handleProfileChange('fullName', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
                  Professional Headline *
                </label>
                <input
                  type="text"
                  placeholder="e.g. HR & People Operations Professional"
                  value={passport.profile.headline}
                  onChange={(e) => handleProfileChange('headline', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
                  Current Location (City, State)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Pune, Maharashtra, India"
                  value={passport.profile.currentLocation || ''}
                  onChange={(e) => handleProfileChange('currentLocation', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
                  Country
                </label>
                <input
                  type="text"
                  placeholder="e.g. India"
                  value={passport.profile.country || ''}
                  onChange={(e) => handleProfileChange('country', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +91 90000 12345"
                  value={passport.profile.phone || ''}
                  onChange={(e) => handleProfileChange('phone', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. ananya.sharma@example.com"
                  value={passport.profile.email || ''}
                  onChange={(e) => handleProfileChange('email', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
                  Nationality (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Indian"
                  value={passport.profile.nationality || ''}
                  onChange={(e) => handleProfileChange('nationality', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1 font-mono">
                  Professional Executive Summary
                </label>
                <textarea
                  rows={3}
                  placeholder="A concise summary highlighting your cumulative leadership, adaptability across markets, and core value proposition..."
                  value={passport.profile.summary || ''}
                  onChange={(e) => handleProfileChange('summary', e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand resize-y"
                />
              </div>
            </div>
          </section>

          {/* SECTION 2: CAREER TIMELINE (ROLES & RELOCATIONS) */}
          <section className="bg-surface border border-line rounded-xl p-5 sm:p-7 shadow-2xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-line gap-2">
              <div>
                <h2 className="font-serif text-lg font-semibold text-ink">
                  2. Career Progression & Relocation Transitions
                </h2>
                <p className="text-xs text-muted">
                  Add roles and frame family moves as intentional context on the same timeline.
                </p>
              </div>

              {/* Add Entry Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-2 sm:pt-0">
                <button
                  onClick={() => {
                    setEditingTransition(undefined);
                    setEditingExperience(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand text-white text-xs font-medium hover:bg-brand-dark transition-colors cursor-pointer shadow-2xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Role</span>
                </button>

                <button
                  onClick={() => {
                    setEditingExperience(undefined);
                    setEditingTransition(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-relocation-tint border border-relocation-line text-relocation text-xs font-semibold hover:bg-relocation-tint/80 transition-colors cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Add Relocation Context</span>
                </button>
              </div>
            </div>

            {/* Active Experience Form Modal / Inline */}
            {editingExperience !== undefined && (
              <div className="my-4">
                <ExperienceForm
                  initialData={editingExperience}
                  onSave={handleSaveExperience}
                  onCancel={() => setEditingExperience(undefined)}
                />
              </div>
            )}

            {/* Active Relocation Form Modal / Inline */}
            {editingTransition !== undefined && (
              <div className="my-4">
                <RelocationForm
                  initialData={editingTransition}
                  onSave={handleSaveTransition}
                  onCancel={() => setEditingTransition(undefined)}
                />
              </div>
            )}

            {/* Render Timeline with Interactive Controls */}
            <div className="pt-2">
              <CareerTimeline
                experiences={passport.experience}
                transitions={passport.transitions}
                interactive={true}
                onEditExperience={(exp) => {
                  setEditingTransition(undefined);
                  setEditingExperience(exp);
                }}
                onDeleteExperience={handleDeleteExperience}
                onEditTransition={(trans) => {
                  setEditingExperience(undefined);
                  setEditingTransition(trans);
                }}
                onDeleteTransition={handleDeleteTransition}
              />
            </div>
          </section>

          {/* SECTION 3: EDUCATION & CREDENTIALS */}
          <section className="bg-surface border border-line rounded-xl p-5 sm:p-7 shadow-2xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <div>
                <h2 className="font-serif text-lg font-semibold text-ink">
                  3. Education & Certifications
                </h2>
                <p className="text-xs text-muted">
                  Degrees, diplomas, and portable certifications (e.g. PMP, SHRM, Six Sigma, CPA).
                </p>
              </div>

              {!showEduForm && (
                <button
                  onClick={() => setShowEduForm(true)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Degree / Certification</span>
                </button>
              )}
            </div>

            {/* Inline Add Education Form */}
            {showEduForm && (
              <form onSubmit={handleAddEducation} className="p-4 rounded-lg bg-canvas/50 border border-line space-y-3">
                <h4 className="text-xs font-semibold text-ink uppercase tracking-wider font-mono">
                  New Education or Certification
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-mono text-muted mb-1">Qualification / Degree *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Bachelor of Business Administration (BBA) or HR Analytics"
                      value={newEduQual}
                      onChange={(e) => setNewEduQual(e.target.value)}
                      className="w-full text-xs sm:text-sm px-3 py-1.5 rounded-md border border-line bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-muted mb-1">Year Completed</label>
                    <input
                      type="text"
                      placeholder="e.g. 2018"
                      value={newEduYear}
                      onChange={(e) => setNewEduYear(e.target.value)}
                      className="w-full text-xs sm:text-sm px-3 py-1.5 rounded-md border border-line bg-white"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-mono text-muted mb-1">Institution / Issuing Body *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Savitribai Phule Pune University, Pune"
                      value={newEduInst}
                      onChange={(e) => setNewEduInst(e.target.value)}
                      className="w-full text-xs sm:text-sm px-3 py-1.5 rounded-md border border-line bg-white"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowEduForm(false)}
                    className="px-3 py-1 text-xs text-muted hover:text-ink cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3.5 py-1 rounded bg-brand text-white text-xs font-medium hover:bg-brand-dark cursor-pointer"
                  >
                    Save Entry
                  </button>
                </div>
              </form>
            )}

            {/* Render Current Education Entries */}
            <div className="space-y-3">
              {passport.education.length === 0 ? (
                <p className="text-xs text-faint italic py-2">No education or certification entries added.</p>
              ) : (
                passport.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-line bg-canvas/30 hover:bg-canvas/50 transition-colors"
                  >
                    <div className="flex items-start gap-2.5">
                      <GraduationCap className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs sm:text-sm font-semibold text-ink">{edu.qualification}</h4>
                        <p className="text-xs text-muted">
                          {edu.institution}
                          {edu.year && <> &middot; {edu.year}</>}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteEducation(edu.id)}
                      title="Remove education"
                      className="p-1 text-muted hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* SECTION 4: CORE COMPETENCIES & PORTABLE SKILLS */}
          <section className="bg-surface border border-line rounded-xl p-5 sm:p-7 shadow-2xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <div>
                <h2 className="font-serif text-lg font-semibold text-ink">
                  4. Core Competencies & Portable Skills
                </h2>
                <p className="text-xs text-muted">
                  Skills that travel with you across industries, locations, and duty stations.
                </p>
              </div>
              <Wrench className="w-4 h-4 text-faint" />
            </div>

            {/* Skill Input Form */}
            <form onSubmit={handleAddSkill} className="flex gap-2">
              <input
                type="text"
                placeholder="Type a skill and press Enter (or comma-separated list)..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                className="flex-1 text-sm px-3 py-2 rounded-lg border border-line bg-canvas/30 focus:bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-brand text-white text-xs sm:text-sm font-medium hover:bg-brand-dark transition-colors cursor-pointer shrink-0"
              >
                Add Skill
              </button>
            </form>

            {/* Quick Suggestions */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
              <span className="font-mono text-[11px] text-faint uppercase mr-1">Suggestions:</span>
              {[
                'Recruitment',
                'HR Operations',
                'Employee Engagement',
                'Documentation',
                'Microsoft Excel',
                'People Management',
                'Remote Collaboration',
              ].map((sug) => (
                <button
                  key={sug}
                  type="button"
                  onClick={() => {
                    if (!passport.skills.includes(sug)) {
                      setPassport((prev) => ({
                        ...prev,
                        skills: [...prev.skills, sug],
                      }));
                      showNotification(`Added ${sug}`);
                    }
                  }}
                  className="px-2 py-0.5 rounded bg-subtle hover:bg-brand-tint hover:text-brand transition-colors text-[11px] cursor-pointer"
                >
                  + {sug}
                </button>
              ))}
            </div>

            {/* Active Skills Tag Cloud */}
            <div className="pt-2">
              {passport.skills.length === 0 ? (
                <p className="text-xs text-faint italic py-2">No skills added yet.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {passport.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-subtle text-ink font-medium text-xs border border-line-subtle group hover:border-red-300 transition-colors"
                    >
                      <span>{skill}</span>
                      <button
                        onClick={() => handleRemoveSkill(skill)}
                        className="text-muted hover:text-red-600 transition-colors cursor-pointer"
                        title="Remove skill"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Bottom Action Footer for Editor */}
          <div className="p-4 rounded-xl bg-brand-tint/60 border border-brand/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-brand">
              <Check className="w-4 h-4 shrink-0" />
              <span>All updates are stored automatically in your browser localStorage.</span>
            </div>
            <button
              onClick={() => setActiveTab('preview')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand text-white font-medium hover:bg-brand-dark transition-colors cursor-pointer shadow-xs shrink-0"
            >
              <Eye className="w-4 h-4" />
              <span>Preview & Print Document</span>
            </button>
          </div>
        </div>
      )}

      {/* When in edit mode, ensure print produces the clean passport document rather than form inputs */}
      {activeTab === 'edit' && (
        <div className="hidden print:block">
          <PassportPreview passport={passport} />
        </div>
      )}
    </div>
  );
};
