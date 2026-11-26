import React from 'react';
import { resumeData } from '../data/resumeData';
import { Section } from './Section';

export const Experience: React.FC = () => (
  <Section id="experience" index="04" title="Pengalaman">
    <ol className="divide-y divide-line border-y border-line">
      {resumeData.timeline.map((item) => (
        <li key={`${item.title}-${item.year}`} className="grid gap-2 py-6 sm:grid-cols-[140px_1fr] sm:gap-6">
          <div>
            <p className="meta text-accent">{item.year}</p>
            <p className="meta mt-1">
              {item.type === 'education' ? 'Pendidikan' : 'Pengalaman'}
            </p>
          </div>
          <div>
            <h3 className="font-semibold leading-snug text-ink">{item.title}</h3>
            <p className="mt-0.5 text-sm text-ink-2">{item.organization}</p>
            <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-ink-2">{item.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  </Section>
);
