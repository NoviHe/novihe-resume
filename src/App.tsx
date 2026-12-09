import { useEffect } from 'react';
import type { MouseEvent } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { JourneyPage } from './pages/JourneyPage';
import { ContactPage } from './pages/ContactPage';
import { ResumePage } from './pages/ResumePage';
import { useRoute } from './hooks/useRoute';
import { LanguageProvider } from './i18n/LanguageProvider';
import { useLanguage } from './i18n/useLanguage';

const AppContent = () => {
  const { route } = useRoute();
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t.titles[route];
  }, [route, t]);

  // Keep the skip link from being read as a hash-route change.
  const skipToContent = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById('main')?.focus();
  };

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-blue-600 focus:px-3 focus:py-2 focus:text-sm focus:text-white"
      >
        {t.ui.skip}
      </a>

      <Navbar route={route} />

      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {route === 'projects' && <ProjectsPage />}
        {route === 'journey' && <JourneyPage />}
        {route === 'contact' && <ContactPage />}
        {route === 'resume' && <ResumePage />}
        {route === 'about' && <AboutPage />}
      </main>

      <Footer />
    </div>
  );
};

export const App = () => (
  <LanguageProvider>
    <AppContent />
  </LanguageProvider>
);

export default App;
