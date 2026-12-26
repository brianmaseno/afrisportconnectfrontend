import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Brand } from './Brand';
import { corpNav, navMenus } from '../corp/content';
import { useAuth } from '../lib/auth';
import { APP_ENABLED } from '../lib/api';
import { useI18n } from '../lib/i18n';
import { LanguageSwitcher } from './LanguageSwitcher';
import './Nav.css';

/** Playbook §1.3: ten menus; persistent actions Get the App, Fan Passport, Join/Register, Partner With Us. */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const { pathname } = useLocation();
  const { isAuthenticated } = useAuth();
  const { t } = useI18n();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpenGroup(null);
      setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openNow = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpenGroup(label);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenGroup(null), 160);
  };

  const registerTo = APP_ENABLED ? '/signup' : '/download';

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}${mobileOpen ? ' menu-open' : ''}`} onMouseLeave={closeSoon}>
      <div className="nav-inner shell-wide">
        <Brand />

        <nav className="nav-links" aria-label="Primary">
          {navMenus.map((menu) => {
            const groups = menu.groups.map((g) => corpNav.find((x) => x.label === g)!);
            return (
              <div
                key={menu.label}
                className={`nav-group${openGroup === menu.label ? ' open' : ''}`}
                onMouseEnter={() => openNow(menu.label)}
              >
                <button
                  type="button"
                  className="nav-top nav-trigger"
                  aria-expanded={openGroup === menu.label}
                  onClick={() => setOpenGroup((v) => (v === menu.label ? null : menu.label))}
                >
                  {menu.label}
                  <svg viewBox="0 0 10 6" aria-hidden="true" className="nav-caret">
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
                <div className={`nav-panel nav-panel-compact${groups.length > 1 ? ' nav-panel-wide' : ''}`}>
                  <div className="nav-panel-inner nav-panel-cols">
                    {groups.map((g) => (
                      <div key={g.label} className="nav-panel-col">
                        {groups.length > 1 && <h4 className="nav-panel-title">{g.label}</h4>}
                        {g.items.map((item) => (
                          <Link key={item.to + item.label} to={item.to} className="nav-panel-item">
                            <strong>{item.label}</strong>
                            <em aria-hidden="true">→</em>
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
          <NavLink to="/partners" className={({ isActive }) => (isActive ? 'nav-top nav-partners active' : 'nav-top nav-partners')}>
            Partners
          </NavLink>
        </nav>

        <div className="nav-actions">
          <LanguageSwitcher className="nav-lang" />
          <Link className="nav-signin nav-act-wide" to="/super-app/fan-passport">
            Fan Passport
          </Link>
          <Link className="button button-ghost button-sm nav-act-wide" to="/partnerships/apply">
            Partner With Us
          </Link>
          <Link className="button button-gold button-sm nav-cta nav-act-mid" to="/download">
            Get the App
          </Link>
          {APP_ENABLED && !isAuthenticated && (
            <Link className="nav-signin" to="/login">
              {t('nav.signIn')}
            </Link>
          )}
          <Link className="button button-green button-sm nav-cta" to={APP_ENABLED && isAuthenticated ? '/app' : registerTo}>
            {APP_ENABLED && isAuthenticated ? t('nav.myAccount') : 'Join / Register'}
          </Link>
          <button
            className="menu-button"
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`nav-drawer${mobileOpen ? ' open' : ''}`}>
        <div className="nav-drawer-scroll">
          <NavLink to="/" end className="drawer-link drawer-lead">
            Home
          </NavLink>
          <NavLink to="/partners" className="drawer-link drawer-lead">
            Partners
          </NavLink>
          <div className="drawer-auth">
            <Link className="button button-gold" to="/download">
              Get the App
            </Link>
            <Link className="button button-ghost" to="/super-app/fan-passport">
              Fan Passport
            </Link>
            <Link className="button button-green" to={registerTo}>
              Join / Register
            </Link>
            <Link className="button button-ghost" to="/partnerships/apply">
              Partner With Us
            </Link>
          </div>

          {corpNav.map((group) => (
            <section key={group.label} className="drawer-group">
              <h3>{group.label}</h3>
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end
                  className={({ isActive }) => (isActive ? 'drawer-link active' : 'drawer-link')}
                >
                  {item.label}
                  <em aria-hidden="true">→</em>
                </NavLink>
              ))}
            </section>
          ))}

          <div className="drawer-footer">
            <LanguageSwitcher className="drawer-lang" />
            {APP_ENABLED && !isAuthenticated && (
              <Link className="button button-ghost" to="/login">
                {t('nav.signIn')}
              </Link>
            )}
            <div className="drawer-meta">
              <Link to="/privacy">{t('nav.privacy')}</Link>
              <Link to="/terms">{t('nav.terms')}</Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
