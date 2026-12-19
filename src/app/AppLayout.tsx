import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import { useApi } from '../lib/useApi';
import { brand } from '../lib/media';
import { mediaUrl } from '../lib/api';
import { initials } from '../lib/format';
import { appNav, appPrimaryNav, type AppNavItem } from './nav';
import './app.css';

const routesBySpecificity = [...appPrimaryNav, ...appNav.flatMap((group) => group.items)]
  .sort((first, second) => second.to.length - first.to.length);

/** Blocks the authenticated area until a session is confirmed. */
export function RequireAuth() {
  const { isAuthenticated, booting } = useAuth();
  const location = useLocation();

  if (booting) {
    return (
      <div className="app-boot">
        <img src={brand.lockup} alt="Afrisport Connect" width={150} />
        <span className="app-boot-bar" aria-hidden="true" />
        <p>Loading your account…</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <AppLayout />;
}

function AppLayout() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');
  const drawer = useRef<HTMLElement>(null);
  const drawerClose = useRef<HTMLButtonElement>(null);
  const drawerTrigger = useRef<HTMLButtonElement>(null);
  const activeItem = routesBySpecificity.find((item) =>
    pathname === item.to || (!item.end && pathname.startsWith(`${item.to}/`)),
  );
  const activeGroup = appNav.find((group) => group.items.some((item) => item === activeItem))?.label;
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  // Unread badge on the Notifications item.
  const unread = useApi<{ count?: number; unread?: number }>('/notifications/unread-count');
  const unreadCount = unread.data?.count ?? unread.data?.unread ?? 0;

  useEffect(() => {
    setNavOpen(false);
    setMenuOpen(false);
    setNavSearch('');
    // Without this a route change keeps the previous scroll offset, so pages
    // opened from part-way down a long list start in the middle or at the end.
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    if (activeGroup) setOpenGroups((groups) => ({ ...groups, [activeGroup]: true }));
  }, [activeGroup]);

  useEffect(() => {
    if (!navOpen) return;
    const previousOverflow = document.body.style.overflow;
    const desktop = window.matchMedia('(min-width: 1001px)');
    document.body.style.overflow = 'hidden';
    drawerClose.current?.focus();

    const closeAtDesktop = () => {
      if (desktop.matches) setNavOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setNavOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = Array.from(drawer.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled])',
      ) ?? []).filter((element) => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    desktop.addEventListener('change', closeAtDesktop);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', closeAtDesktop);
      window.removeEventListener('keydown', onKeyDown);
      if (!desktop.matches) drawerTrigger.current?.focus();
    };
  }, [navOpen]);

  const avatar = mediaUrl(user?.avatar);
  const search = navSearch.trim().toLowerCase();
  const searchResults = search
    ? [...appPrimaryNav, ...appNav.flatMap((group) => group.items)]
        .filter((item) => item.label.toLowerCase().includes(search))
    : [];

  const renderNavItem = (item: AppNavItem) => {
    const isActive = item.to === activeItem?.to;
    return (
      <Link key={item.to} to={item.to} onClick={() => setNavOpen(false)}
        className={`app-nav-link${isActive ? ' active' : ''}`} aria-current={isActive ? 'page' : undefined}>
        <span className="app-nav-icon" aria-hidden="true">{item.icon}</span>
        <span>{item.label}</span>
        {item.to === '/app/notifications' && unreadCount > 0 && (
          <span className="app-nav-badge" aria-label={`${unreadCount} unread notifications`}>
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </Link>
    );
  };

  return (
    <div className="app">
      {/* ---------- Sidebar ---------- */}
      <aside ref={drawer} id="app-sidebar" className={`app-side${navOpen ? ' open' : ''}`}
        role={navOpen ? 'dialog' : undefined} aria-modal={navOpen || undefined}
        aria-label={navOpen ? 'App navigation' : undefined}>
        <div className="app-side-header">
          <Link className="app-side-brand" to="/app" onClick={() => setNavOpen(false)}>
            <img src={brand.mark} alt="" width={36} height={36} />
            <span>Afrisport Connect<span className="brand-dot">.</span></span>
          </Link>
          <button ref={drawerClose} className="app-side-close" type="button" aria-label="Close navigation"
            onClick={() => setNavOpen(false)}>
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <label className="app-nav-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4 4" strokeLinecap="round" />
          </svg>
          <input type="search" aria-label="Find a page" placeholder="Find a page" value={navSearch}
            onChange={(event) => setNavSearch(event.target.value)} />
        </label>

        <nav className="app-nav" aria-label="App pages">
          {search ? (
            searchResults.length > 0 ? searchResults.map(renderNavItem) : (
              <p className="app-nav-empty" role="status">No pages match your search.</p>
            )
          ) : (
            <>
              <div className="app-nav-primary">{appPrimaryNav.map(renderNavItem)}</div>
              <div className="app-nav-sections">
                {appNav.map((group, index) => {
                  const groupId = `app-nav-group-${index}`;
                  const isOpen = openGroups[group.label] ?? group.label === activeGroup;
                  return (
                    <div key={group.label} className="app-nav-group">
                      <button type="button" className="app-nav-disclosure" aria-expanded={isOpen} aria-controls={groupId}
                        onClick={() => setOpenGroups((groups) => ({ ...groups, [group.label]: !isOpen }))}>
                        <span className="app-nav-icon" aria-hidden="true">{group.icon}</span>
                        <span>{group.label}</span>
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="app-nav-chev">
                          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <div className="app-nav-group-items" id={groupId} hidden={!isOpen}>
                        {group.items.map(renderNavItem)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </nav>

        <div className="app-side-foot">
          <Link to="/" className="app-nav-link">
            <span className="app-nav-icon" aria-hidden="true">
              ←
            </span>
            Back to website
          </Link>
        </div>
      </aside>

      {navOpen && (
        <div
          className="app-scrim"
          aria-hidden="true"
          onClick={() => setNavOpen(false)}
        />
      )}

      {/* ---------- Main ---------- */}
      <div className="app-main" inert={navOpen}>
        <header className="app-top">
          <button
            ref={drawerTrigger}
            className="app-burger"
            type="button"
            aria-label="Open navigation"
            aria-expanded={navOpen}
            aria-controls="app-sidebar"
            onClick={() => setNavOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>

          <Link className="app-top-brand" to="/app">
            <img src={brand.mark} alt="" width={28} height={28} />
          </Link>

          <div className="app-top-spacer" />

          <Link className="app-top-icon" to="/app/notifications" aria-label="Notifications">
            <span aria-hidden="true">◔</span>
            {unreadCount > 0 && <i className="app-top-dot" />}
          </Link>

          <div className="app-user">
            <button
              type="button"
              className="app-user-button"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {avatar ? (
                <img className="app-avatar" src={avatar} alt="" />
              ) : (
                <span className="app-avatar app-avatar-fallback">{initials(user?.name)}</span>
              )}
              <span className="app-user-name">{user?.name ?? 'Account'}</span>
              <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
                <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>

            {menuOpen && (
              <div className="app-user-menu" role="menu">
                <div className="app-user-meta">
                  <strong>{user?.name}</strong>
                  <span>{user?.email ?? user?.phone}</span>
                </div>
                <Link to="/app/profile" role="menuitem">
                  Profile
                </Link>
                <Link to="/app/membership" role="menuitem">
                  Membership
                </Link>
                <Link to="/app/security" role="menuitem">
                  Security
                </Link>
                <button type="button" role="menuitem" onClick={() => void logout()}>
                  Sign out
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
