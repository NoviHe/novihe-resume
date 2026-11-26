import React, { useState } from 'react';
import { Download, Menu, SquareTerminal, X } from 'lucide-react';
import { resumeData } from '../data/resumeData';

interface NavbarProps {
  onOpenTerminal: () => void;
}

const navLinks = [
  { index: '01', label: 'Tentang', href: '#about' },
  { index: '02', label: 'Keahlian', href: '#skills' },
  { index: '03', label: 'Proyek', href: '#projects' },
  { index: '04', label: 'Pengalaman', href: '#experience' },
  { index: '05', label: 'Kontak', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-sm">
      <nav className="container-page flex h-16 items-center justify-between gap-6" aria-label="Primary">
        <a href="#home" className="flex items-center gap-2.5 font-mono text-sm font-medium text-ink">
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-accent text-[12px] font-semibold text-accent-fg"
            aria-hidden="true"
          >
            NH
          </span>
          {resumeData.profile.name}
        </a>

        <ul className="hidden items-center lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group flex items-baseline gap-1.5 rounded-sm px-3 py-2 font-mono text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink"
              >
                <span className="text-[11px] text-ink-3 group-hover:text-accent">{link.index}</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onOpenTerminal}
            className="flex h-10 items-center gap-2 rounded-sm border border-line px-2.5 font-mono text-[13px] text-ink-2 transition-colors duration-150 hover:border-line-strong hover:text-ink"
            aria-label="Buka terminal (Ctrl + K)"
          >
            <SquareTerminal className="h-4 w-4" strokeWidth={1.75} />
            <span className="kbd">Ctrl K</span>
          </button>
          <a href={resumeData.profile.cvFile} download className="btn-primary">
            <Download className="h-4 w-4" strokeWidth={2} />
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="icon-btn h-11 w-11 lg:hidden"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-canvas lg:hidden">
          <ul className="container-page py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-baseline gap-3 py-2.5 font-mono text-[15px] text-ink-2 hover:text-ink"
                >
                  <span className="text-xs text-accent">{link.index}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="container-page grid grid-cols-2 gap-3 border-t border-line py-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="btn-secondary min-h-11"
            >
              <SquareTerminal className="h-4 w-4" strokeWidth={1.75} />
              Terminal
            </button>
            <a href={resumeData.profile.cvFile} download className="btn-primary min-h-11">
              <Download className="h-4 w-4" strokeWidth={2} />
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
