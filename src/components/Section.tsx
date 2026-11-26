import React from 'react';

interface SectionProps {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}

/** Page section with a left-rail console heading on desktop, stacked on mobile. */
export const Section: React.FC<SectionProps> = ({ id, index, title, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="section">
    <div className="container-page grid gap-8 md:grid-cols-[180px_minmax(0,1fr)] md:gap-12">
      <div className="md:sticky md:top-24 md:self-start">
        <p className="meta text-accent" aria-hidden="true">
          {index}
        </p>
        <h2 id={`${id}-title`} className="section-title mt-1">
          {title}
        </h2>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  </section>
);
