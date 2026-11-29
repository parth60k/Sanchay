import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  RefreshCw,
  Compass,
  Layers,
  Sparkles,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { HeroPassportPreview } from '../components/HeroPassportPreview';
import { CareerTimeline } from '../components/CareerTimeline';
import { SAMPLE_PASSPORT } from '../lib/sampleData';

interface LandingPageProps {
  onNavigate: (view: 'landing' | 'passport', targetSection?: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-24 sm:space-y-32">
      {/* 1. HERO SECTION */}
      <section className="pt-8 sm:pt-16 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-tint border border-brand/15 text-brand text-xs font-mono font-medium tracking-wide uppercase">
              <Compass className="w-3.5 h-3.5" />
              <span>Your career, wherever life takes you</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-ink font-bold tracking-tight leading-[1.12]">
              Your career should <span className="text-brand italic font-normal">move with you.</span>
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl font-sans">
              Military life can mean new cities, new beginnings, and career interruptions. Career Continuity Passport helps military spouses bring their experience, skills, and the context behind career breaks into one coherent professional story.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                onClick={() => onNavigate('passport')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-brand text-white font-medium text-sm sm:text-base hover:bg-brand-dark transition-all shadow-sm hover:shadow cursor-pointer group"
              >
                <span>Create your passport</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('how-it-works');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-line bg-surface text-ink font-medium text-sm sm:text-base hover:bg-subtle transition-colors cursor-pointer"
              >
                See how it works
              </button>
            </div>

            {/* Proof / Trust Points */}
            <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-muted border-t border-line-subtle">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand" />
                <span>Relocation context clearly articulated</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-olive" />
                <span>100% private in-browser storage</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-muted" />
                <span>Print & Save as PDF ready</span>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Visual Passport Preview Card */}
          <div className="lg:col-span-5">
            <HeroPassportPreview />
          </div>
        </div>
      </section>

      {/* 2. WHY IT MATTERS (PROBLEM SECTION) */}
      <section id="why-it-matters" className="scroll-mt-24">
        <SectionHeading
          eyebrow="The Challenge"
          title="Why relocation context matters in hiring"
          description="Frequent military postings often force spouses to leave jobs, navigate state licensing barriers, and repeatedly defend career gaps. Automated resumes hide the resilience behind those transitions."
          centered={true}
        />

        {/* Contrast Cards: Traditional Resume vs. Continuity Passport */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {/* Card A: Traditional Resume */}
          <div className="bg-surface rounded-xl border border-line p-6 sm:p-8 space-y-4 relative opacity-85">
            <div className="inline-block text-[11px] font-mono uppercase tracking-wider text-muted font-semibold bg-subtle px-2.5 py-1 rounded">
              Standard Chronological Resume
            </div>
            <h3 className="font-serif text-lg font-semibold text-ink">
              Fragments your professional identity
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold shrink-0">&times;</span>
                <span>Automated applicant tracking filters flag gaps between jobs as disqualifying inactivity.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold shrink-0">&times;</span>
                <span>Forces spouses to repeatedly explain personal relocation reasons during every single interview.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold shrink-0">&times;</span>
                <span>Makes cross-functional consulting, continuous education, or volunteering during moves invisible.</span>
              </li>
            </ul>
          </div>

          {/* Card B: Career Continuity Passport */}
          <div className="bg-brand-tint/40 rounded-xl border-2 border-brand/30 p-6 sm:p-8 space-y-4 relative shadow-xs">
            <div className="inline-block text-[11px] font-mono uppercase tracking-wider text-brand font-semibold bg-white px-2.5 py-1 rounded border border-brand/20">
              Career Continuity Passport
            </div>
            <h3 className="font-serif text-lg font-semibold text-brand-dark">
              Connects your journey with dignity
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-ink/85">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Frames relocations as positive geographic transitions rather than unexplained downtime.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Showcases portable skills, certifications, and independent advisory completed during moves.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Provides a calm, credible document you can attach to applications or share with your network.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Supporting Core Insight */}
        <div className="mt-10 p-5 rounded-xl bg-surface border border-line text-center max-w-2xl mx-auto text-xs sm:text-sm text-muted">
          <p>
            <strong className="text-ink font-semibold">Core Product Principle:</strong> Career gaps are context, not personal failure. Your skills and achievements compound with every location.
          </p>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section id="how-it-works" className="scroll-mt-24">
        <SectionHeading
          eyebrow="Three Simple Steps"
          title="How the Career Passport works"
          description="Designed to take less than five minutes. No complicated dashboards, no account creation, and no sensitive military data required."
          centered={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Step 1 */}
          <div className="bg-surface border border-line rounded-xl p-6 sm:p-8 space-y-4 hover:border-brand/40 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-brand-tint border border-brand/20 flex items-center justify-center text-brand font-mono font-bold text-sm">
              01
            </div>
            <h3 className="font-serif text-lg font-semibold text-ink">
              Build your core profile
            </h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Enter your professional headline, education, portable skills, and key employment roles across every organization you’ve served.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-surface border border-line rounded-xl p-6 sm:p-8 space-y-4 hover:border-brand/40 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-relocation-tint border border-relocation-line flex items-center justify-center text-relocation font-mono font-bold text-sm">
              02
            </div>
            <h3 className="font-serif text-lg font-semibold text-ink">
              Add your relocations
            </h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Record duty station moves and transition periods. Explain the relocation reason simply and capture any certifications, advisory, or remote work done in between.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-surface border border-line rounded-xl p-6 sm:p-8 space-y-4 hover:border-brand/40 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-olive-tint border border-olive/20 flex items-center justify-center text-olive font-mono font-bold text-sm">
              03
            </div>
            <h3 className="font-serif text-lg font-semibold text-ink">
              Preview & print anywhere
            </h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Review your unified career timeline. Instantly print or save a clean, professional PDF to accompany job applications or send to prospective employers.
            </p>
          </div>
        </div>
      </section>

      {/* 4. SAMPLE PASSPORT TIMELINE SHOWCASE */}
      <section id="sample-passport" className="scroll-mt-24">
        <SectionHeading
          eyebrow="Fictional Sample"
          title="See a working career continuity timeline"
          description="Here is a fictional example showing how an Indian military spouse across 3 family relocations presents their cumulative experience, career interruption context, and transferable skills with clarity and dignity."
          centered={true}
        />

        <div className="bg-surface border border-line rounded-xl p-6 sm:p-10 shadow-xs max-w-4xl mx-auto">
          {/* Header of Sample */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-line gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-brand font-semibold">
                <span>FICTIONAL SAMPLE RECORD</span>
                <span className="text-faint">&bull;</span>
                <span className="text-muted">PUNE, MAHARASHTRA, INDIA</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink mt-1">
                {SAMPLE_PASSPORT.profile.fullName}
              </h3>
              <p className="text-xs sm:text-sm text-brand font-medium">
                {SAMPLE_PASSPORT.profile.headline}
              </p>
            </div>

            <button
              onClick={() => onNavigate('passport')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand text-white text-xs sm:text-sm font-medium hover:bg-brand-dark transition-colors cursor-pointer self-start sm:self-auto shrink-0 shadow-2xs"
            >
              <Sparkles className="w-4 h-4" />
              <span>Customize this in editor</span>
            </button>
          </div>

          {/* Unified Timeline Render */}
          <CareerTimeline
            experiences={SAMPLE_PASSPORT.experience}
            transitions={SAMPLE_PASSPORT.transitions}
            interactive={false}
          />
        </div>
      </section>

      {/* 5. PRODUCT VALUES / PRIVACY GUARANTEE */}
      <section className="bg-subtle/50 rounded-2xl border border-line p-8 sm:p-12 max-w-4xl mx-auto text-left">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <div className="w-8 h-8 rounded-md bg-white border border-line flex items-center justify-center text-brand">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="font-serif font-semibold text-ink text-base">Operational Safety</h4>
            <p className="text-xs text-muted leading-relaxed">
              We never ask for military units, ranks, base names, or operational security details. Only city, state, and country context.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-8 h-8 rounded-md bg-white border border-line flex items-center justify-center text-olive">
              <Layers className="w-4 h-4" />
            </div>
            <h4 className="font-serif font-semibold text-ink text-base">Zero Data Harvesting</h4>
            <p className="text-xs text-muted leading-relaxed">
              No account creation, no cloud trackers, and no passwords. Your records stay entirely within your local browser storage.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-8 h-8 rounded-md bg-white border border-line flex items-center justify-center text-relocation">
              <RefreshCw className="w-4 h-4" />
            </div>
            <h4 className="font-serif font-semibold text-ink text-base">100% Free & Portable</h4>
            <p className="text-xs text-muted leading-relaxed">
              Designed as a lightweight utility for military families. Generate your PDF anytime without fees or subscriptions.
            </p>
          </div>
        </div>
      </section>

      {/* 6. FINAL CLOSING CTA */}
      <section className="text-center max-w-2xl mx-auto space-y-6 pt-4 pb-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink tracking-tight">
          Don’t let your next relocation reset your progress.
        </h2>
        <p className="text-sm sm:text-base text-muted leading-relaxed font-sans">
          Your professional experience is cumulative and valuable. Build your portable Career Continuity Passport in minutes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => onNavigate('passport')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand text-white font-medium text-sm sm:text-base hover:bg-brand-dark transition-all shadow-sm cursor-pointer"
          >
            <span>Create your passport now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              const el = document.getElementById('sample-passport');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-line bg-surface text-ink font-medium text-sm sm:text-base hover:bg-subtle transition-colors cursor-pointer"
          >
            Review sample again
          </button>
        </div>
      </section>
    </div>
  );
};
