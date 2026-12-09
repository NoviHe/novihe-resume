import { useCallback, useEffect, useState } from 'react';

export type Route = 'about' | 'projects' | 'journey' | 'contact' | 'resume';

const ROUTES: Route[] = ['about', 'projects', 'journey', 'contact', 'resume'];

const readRoute = (): Route => {
  const hash = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  return (ROUTES as string[]).includes(hash) ? (hash as Route) : 'about';
};

/** Tiny hash router so the site keeps working on static hosts and GitHub Pages. */
export const useRoute = () => {
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    const sync = () => {
      setRoute(readRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const navigate = useCallback((next: Route) => {
    window.location.hash = next === 'about' ? '/' : `/${next}`;
  }, []);

  return { route, navigate };
};
