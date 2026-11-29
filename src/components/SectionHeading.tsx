import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  centered = false,
  className = '',
}) => {
  return (
    <div className={`mb-10 sm:mb-14 ${centered ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <span className="text-[11px] font-mono uppercase tracking-widest font-semibold text-brand px-2.5 py-1 rounded bg-brand-tint border border-brand/15 inline-block mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-ink font-semibold tracking-tight leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-muted text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
