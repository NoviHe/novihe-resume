import React from 'react';
import { resumeData } from '../data/resumeData';

const CURRENT_YEAR = new Date().getFullYear();

/** Console-style status bar. */
export const Footer: React.FC = () => (
  <footer className="border-t border-line-strong bg-surface">
    <div className="container-page flex flex-col gap-3 py-5 font-mono text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between">
      <p>
        &copy; {CURRENT_YEAR} {resumeData.profile.name}
      </p>
      <p className="hidden items-center gap-2 sm:flex">
        <span className="kbd">Ctrl K</span> buka terminal
      </p>
      <a href="#home" className="text-link w-fit text-xs text-ink-3">
        Kembali ke atas
      </a>
    </div>
  </footer>
);
