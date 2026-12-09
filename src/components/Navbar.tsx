import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useLanguage } from '../i18n/useLanguage';
import type { Route } from '../hooks/useRoute';

interface NavbarProps {
  route: Route;
}

const links: { key: 'about' | 'journey' | 'projects' | 'contact'; href: string; route?: Route }[] = [
  { key: 'about', href: '#/', route: 'about' },
  { key: 'journey', href: '#/journey', route: 'journey' },
  { key: 'projects', href: '#/projects', route: 'projects' },
  { key: 'contact', href: '#/contact', route: 'contact' },
];

export const Navbar = ({ route }: NavbarProps) => {
  const { theme, toggleTheme } = useTheme();
  const { t, language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  const themeIcon = isDark ? (
    <Moon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
  ) : (
    <Sun className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
  );

  const languageButtonClass = (active: boolean) =>
    `px-0.5 text-sm transition-colors duration-200 ${
      active
        ? 'font-semibold text-heading dark:text-gray-50'
        : 'font-normal text-gray-400 hover:text-heading dark:text-gray-500 dark:hover:text-gray-100'
    }`;

  const selectLanguage = (next: 'en' | 'id') => {
    setLanguage(next);
    setMenuOpen(false);
  };

  return (
    <header>
      <nav aria-label={t.nav.navigation}>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center px-8 py-3">
          <div aria-hidden="true" />

          <h3 className="my-0 flex items-center justify-center text-xl">
            <a
              href="#/"
              onClick={() => setMenuOpen(false)}
              className="italic text-heading no-underline dark:text-white"
            >
              NoviHe
            </a>
          </h3>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t.theme.toLight : t.theme.toDark}
              title={isDark ? t.theme.toLight : t.theme.toDark}
              className="inline-flex items-center justify-center rounded p-2 text-body transition-colors duration-200 hover:text-heading dark:text-gray-400 dark:hover:text-gray-100 md:hidden"
            >
              {themeIcon}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? t.ui.closeMenu : t.ui.openMenu}
              aria-expanded={menuOpen}
              className="inline-flex items-center justify-center rounded p-2 text-body transition-colors duration-200 hover:text-heading dark:text-gray-400 dark:hover:text-gray-100 md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className={menuOpen ? 'block' : 'hidden md:block'}>
          <ul className="flex list-none flex-col items-center gap-1 px-8 pb-4 md:flex-row md:justify-center md:gap-5 md:p-0 md:pb-1">
            {links.map((link) => {
              const active = link.route === route;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`nav-link ${active ? 'nav-link-active' : ''}`}
                  >
                    {t.nav[link.key]}
                  </a>
                </li>
              );
            })}

            <li>
              <a
                href="#/resume"
                onClick={() => setMenuOpen(false)}
                aria-current={route === 'resume' ? 'page' : undefined}
                className={`nav-link ${route === 'resume' ? 'nav-link-active' : ''}`}
              >
                {t.nav.resume}
              </a>
            </li>

            <li className="flex items-center gap-1.5" role="group" aria-label={t.language.label}>
              <button
                type="button"
                onClick={() => selectLanguage('en')}
                aria-pressed={language === 'en'}
                title={t.language.toEnglish}
                className={languageButtonClass(language === 'en')}
              >
                EN
              </button>
              <span className="text-gray-300 dark:text-gray-600" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => selectLanguage('id')}
                aria-pressed={language === 'id'}
                title={t.language.toIndonesian}
                className={languageButtonClass(language === 'id')}
              >
                ID
              </button>
            </li>

            <li className="hidden md:block">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? t.theme.toLight : t.theme.toDark}
                title={isDark ? t.theme.toLight : t.theme.toDark}
                className="inline-flex items-center justify-center p-2 text-body transition-colors duration-200 hover:text-heading dark:text-gray-400 dark:hover:text-gray-100"
              >
                {themeIcon}
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};
