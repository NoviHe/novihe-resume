import React from 'react';
import { resumeData } from '../data/resumeData';
import { Section } from './Section';

const focusAreas = [
  {
    title: 'Backend',
    desc: 'Laravel dan PHP murni, arsitektur MVC, Eloquent ORM, serta perancangan database relasional.',
  },
  {
    title: 'Frontend',
    desc: 'Antarmuka web responsif dengan HTML, CSS, JavaScript, Bootstrap, dan Tailwind CSS.',
  },
  {
    title: 'Mobile',
    desc: 'Aplikasi Android native dengan Kotlin, konsumsi REST API, ViewModel, dan UI yang responsif.',
  },
];

export const About: React.FC = () => {
  const { profile } = resumeData;

  // Location and availability live in the hero sysinfo panel; only list what is not shown there.
  const facts = [
    { label: 'Pendidikan', value: 'SMKN 1 Padaherang — RPL' },
    { label: 'Lahir', value: `${profile.birthPlace}, ${profile.birthDate}` },
  ];

  return (
    <Section id="about" index="01" title="Tentang">
      <div className="max-w-[65ch] space-y-4 text-base leading-relaxed text-ink-2">
        <p>{profile.shortBio}</p>
        <p>{profile.extendedBio}</p>
        <p>
          Dari bangku sekolah kejuruan hingga proyek sistem klien dan riset mandiri, saya selalu
          memprioritaskan kode yang bersih, keamanan query database, dan performa aplikasi yang andal.
        </p>
      </div>

      <dl className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="meta">{fact.label}</dt>
            <dd className="mt-1 text-[15px] text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-14 font-mono text-base font-medium text-ink">Fokus utama</h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {focusAreas.map((area) => (
          <li key={area.title} className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-6">
            <span className="font-mono text-sm font-medium text-accent">{area.title}</span>
            <span className="text-[15px] leading-relaxed text-ink-2">{area.desc}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
};
