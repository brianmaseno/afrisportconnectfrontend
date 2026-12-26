import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ActionLink } from './CorpPage';
import { brand, media } from '../lib/media';
import { BRAND } from '../lib/brand';
import { APP_ENABLED } from '../lib/api';
import { partnerAds } from './partners';
import './hero.css';

const audiences = ['FANS', 'ATHLETES', 'CLUBS', 'SPONSORS', 'INVESTORS', 'COMMUNITIES'];
const orbit = ['Fan Passport', 'Super App', 'Clubs & Athletes', 'Partners', 'Impact'];
const marquee = ['CONNECT', 'EMPOWER', 'ELEVATE', 'SPORTS INNOVATION', 'DIGITAL SPORTS', 'YOUTH & WOMEN EMPOWERMENT'];

/** Animated first screen: drifting orbs, drawn pitch lines, rotating audiences, floating logo with orbiting chips, marquee. */
export function HomeHero() {
  const [i, setI] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % audiences.length), 2200);
    return () => window.clearInterval(t);
  }, []);

  // Gentle pointer parallax for the logo stage (desktop only).
  const onMove = (e: React.PointerEvent) => {
    const el = stage.current;
    if (!el || e.pointerType !== 'mouse') return;
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    el.style.setProperty('--px', `${x}px`);
    el.style.setProperty('--py', `${y}px`);
  };

  return (
    <section className="hh" style={{ backgroundImage: `url(${media.heroStadium})` }} onPointerMove={onMove}>
      <div className="hh-veil" aria-hidden="true" />
      <span className="hh-orb hh-orb-a" aria-hidden="true" />
      <span className="hh-orb hh-orb-b" aria-hidden="true" />
      <span className="hh-orb hh-orb-c" aria-hidden="true" />
      <svg className="hh-pitch" viewBox="0 0 1200 640" fill="none" aria-hidden="true">
        <rect x="30" y="30" width="1140" height="580" />
        <path d="M600 30v580M30 170h170v300H30M1170 170h-170v300h170" />
        <circle cx="600" cy="320" r="96" />
      </svg>

      <div className="shell hh-grid">
        <div className="hh-copy">
          <p className="eyebrow hh-in" style={{ '--d': '0ms' } as React.CSSProperties}>
            AFRICAN SPORTS. CONNECTED.
          </p>
          <h1 className="display hh-title" aria-label="Africa's sports future. Connected.">
            {["AFRICA'S", 'SPORTS', 'FUTURE.'].map((w, n) => (
              <span key={w} className="hh-word" aria-hidden="true">
                <span style={{ '--d': `${150 + n * 140}ms` } as React.CSSProperties}>{w}</span>{' '}
              </span>
            ))}
            <span className="hh-word accent" aria-hidden="true">
              <span style={{ '--d': '600ms' } as React.CSSProperties}>CONNECTED.</span>
            </span>
          </h1>

          <p className="hh-rotor hh-in" style={{ '--d': '800ms' } as React.CSSProperties} aria-live="off">
            <span>Connecting</span>
            <span className="hh-rotor-win">
              <b key={i}>{audiences[i]}</b>
            </span>
          </p>

          <p className="hh-lede hh-in" style={{ '--d': '950ms' } as React.CSSProperties}>
            Connecting sports, people, technology, opportunities and investment to unlock Africa&apos;s sporting potential and
            create a more inclusive, innovative and commercially sustainable sports ecosystem.
          </p>

          <div className="corp-actions hh-actions hh-in" style={{ '--d': '1100ms' } as React.CSSProperties}>
            <ActionLink a={{ label: 'EXPLORE OUR ECOSYSTEM', to: '/our-ecosystem' }} variant="gold" />
            <ActionLink a={{ label: 'DISCOVER THE SUPER APP', to: '/super-app' }} variant="ghost" />
          </div>
          <p className="hh-links hh-in" style={{ '--d': '1250ms' } as React.CSSProperties}>
            <Link to={APP_ENABLED ? '/signup' : '/super-app/fan-passport'}>REGISTER FOR FAN PASSPORT</Link>
            <span aria-hidden="true">•</span>
            <Link to="/partnerships">PARTNER WITH US</Link>
          </p>
        </div>

        <div className="hh-stage" ref={stage} aria-hidden="true">
          <span className="hh-ring hh-ring-1" />
          <span className="hh-ring hh-ring-2" />
          <span className="hh-ring hh-ring-3" />
          <img className="hh-logo" src={brand.lockupOriginal} alt="" />
          <ul className="hh-orbit">
            {orbit.map((o, n) => (
              <li key={o} style={{ '--a': `${(360 / orbit.length) * n}deg` } as React.CSSProperties}>
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <a className="hh-partners" href="#partners-ads" aria-label="Featured partners">
        <span>Featured partners</span>
        {partnerAds.map((p) => (
          <img key={p.name} src={p.logo} alt={p.name} />
        ))}
      </a>

      <div className="hh-marquee" aria-hidden="true">
        <div className="hh-marquee-track">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((m, n) => (
            <span key={n}>
              {m} <i>•</i>
            </span>
          ))}
        </div>
      </div>
      <a className="hh-scroll" href="#intro" aria-label="Scroll to content">
        <span />
      </a>
      <p className="sr-only">{BRAND.motto}</p>
    </section>
  );
}
