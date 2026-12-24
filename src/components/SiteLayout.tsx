import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Nav } from './Nav';
import { Footer } from './Footer';
import { Loader } from './Loader';
import { ScrollProgress } from './ScrollProgress';
import { usePointerFx } from '../lib/usePointerFx';
import { PageTranslator } from './PageTranslator';
import './SiteLayout.css';

export function SiteLayout() {
  const { pathname } = useLocation();
  const [transitioning, setTransitioning] = useState(false);
  const glowRef = useRef<HTMLDivElement | null>(null);
  usePointerFx(glowRef);

  useEffect(() => {
    if (pathname === '/') {
      const anchor = document.getElementById(window.location.hash.slice(1));
      if (anchor) anchor.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      setTransitioning(false);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    // Brief wipe so route changes feel authored rather than abrupt.
    setTransitioning(true);
    const timer = window.setTimeout(() => setTransitioning(false), 480);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {pathname !== '/' && <Loader />}
      <ScrollProgress />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      {transitioning && <div className="page-wipe" aria-hidden="true" />}
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <PageTranslator />
      <main id="main" key={pathname} className={`page${transitioning ? ' page-enter' : ''}`}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
