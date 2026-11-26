import React from 'react';
import { ArrowRight } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { GithubIcon } from './GithubIcon';

export const Hero: React.FC = () => {
  const { profile } = resumeData;
  const github = resumeData.socials.find((s) => s.name === 'GitHub');

  return (
    <section id="home" className="relative overflow-x-clip">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-sheen pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-page relative py-20 sm:py-28 lg:py-32">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-line-strong bg-surface/80 py-1.5 pl-1.5 pr-3.5 font-mono text-xs text-ink-2">
            <img
              src={profile.avatar}
              alt={profile.name}
              width={24}
              height={24}
              className="h-6 w-6 rounded-full border border-line-strong object-cover"
            />
            <span className="text-ink">{profile.name}</span>
            <span className="text-ink-3" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
              Tersedia untuk proyek
            </span>
          </div>

          <h1 className="mt-8 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.75rem]">
            Membangun aplikasi web dan Android.
          </h1>

          <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-ink-2 sm:text-lg">
            Full Stack Developer dari Pangandaran — fokus pada backend Laravel, antarmuka web, dan
            aplikasi Android.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href="#projects" className="hero-btn-primary group">
              Lihat proyek
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </a>
            <a href="#contact" className="hero-btn-secondary">
              Hubungi saya
            </a>
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-line bg-surface/80 text-ink-2 transition-colors duration-150 ease-out hover:border-line-strong hover:text-ink active:scale-[0.97]"
                aria-label="Profil GitHub"
              >
                <GithubIcon className="h-[18px] w-[18px]" />
              </a>
            )}
          </div>

          <dl className="mt-14 grid w-full max-w-2xl grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
            <div className="sm:px-6">
              <dt className="text-xs text-ink-3">Proyek</dt>
              <dd className="mt-1 font-mono text-xl font-semibold tracking-tight text-ink [font-variant-numeric:tabular-nums] sm:text-2xl">
                {resumeData.projects.length}
              </dd>
            </div>
            <div className="sm:px-6">
              <dt className="text-xs text-ink-3">Pengalaman</dt>
              <dd className="mt-1 font-mono text-xl font-semibold tracking-tight text-ink [font-variant-numeric:tabular-nums] sm:text-2xl">
                2020–Kini
              </dd>
            </div>
            <div className="sm:px-6">
              <dt className="text-xs text-ink-3">Fokus</dt>
              <dd className="mt-1 font-mono text-base font-semibold tracking-tight text-ink sm:text-lg">
                Web · Android
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};
