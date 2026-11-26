import React from 'react';
import { resumeData } from '../data/resumeData';
import type { SkillItem } from '../data/resumeData';
import { Section } from './Section';

const groups: { label: string; category: SkillItem['category'] }[] = [
  { label: 'Backend', category: 'Backend' },
  { label: 'Frontend', category: 'Frontend' },
  { label: 'Mobile', category: 'Mobile' },
];

export const Skills: React.FC = () => (
  <Section id="skills" index="02" title="Keahlian">
    <div className="divide-y divide-line border-y border-line">
      {groups.map((group) => (
        <div key={group.category} className="grid gap-3 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
          <h3 className="meta pt-2">{group.label}</h3>
          <ul className="flex flex-wrap gap-2">
            {resumeData.skills
              .filter((s) => s.category === group.category)
              .map((skill) => (
                <li
                  key={skill.name}
                  className="inline-flex items-center gap-2 rounded-sm border border-line-strong bg-surface px-3 py-1.5 font-mono text-[13px] text-ink"
                >
                  <img
                    src={skill.icon}
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4 object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  {skill.name}
                </li>
              ))}
          </ul>
        </div>
      ))}

      <div className="grid gap-3 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
        <h3 className="meta">Tools &amp; lainnya</h3>
        <p className="text-[15px] leading-relaxed text-ink-2">
          {resumeData.additionalTech.join(' · ')}
        </p>
      </div>
    </div>
  </Section>
);
