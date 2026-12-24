import { Link } from 'react-router-dom';
import { API_ORIGIN } from '../lib/api';
import { brand } from '../lib/media';
import { BRAND } from '../lib/brand';
import { corpNav, socialLinks } from '../corp/content';
import { EnquiryForm } from '../corp/EnquiryForm';
import { useI18n } from '../lib/i18n';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();
  const { t } = useI18n();

  return (
    <footer className="site-footer grain">
      <div className="footer-cta shell">
        <div className="footer-cta-inner">
          <div>
            <p className="eyebrow">{BRAND.motto}</p>
            <h2 className="display">
              The future of African sports is <span className="accent">a shared journey.</span>
            </h2>
          </div>
          <div className="footer-cta-actions">
            <Link className="button button-gold" to="/signup">
              Join AfriSport Connect <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-ghost" to="/partnerships">
              Partner With Us
            </Link>
          </div>
        </div>
      </div>

      <div className="shell footer-main">
        <div className="footer-grid">
          <div className="footer-intro">
            <img className="footer-logo" src={brand.lockup} alt="AfriSport Connect" />
            <p>
              <strong>{BRAND.motto}</strong>
            </p>
            <p>
              AfriSport Connect connects sports, technology, people and opportunities to support a more visible, inclusive and
              commercially sustainable sports ecosystem across Africa and beyond.
            </p>
            {socialLinks.length > 0 && (
              <ul className="footer-social" aria-label="Social channels">
                {socialLinks.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} aria-label={s.label} target="_blank" rel="noreferrer noopener">
                      <span aria-hidden="true">{s.label.slice(0, 2)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <p className="footer-contact">
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </p>
            <div className="footer-newsletter">
              <h3>Newsletter</h3>
              <EnquiryForm form="newsletter" />
            </div>
          </div>

          {corpNav
            .filter((g) => ['About Us', 'Super App', 'Partnerships', 'Impact & CSR', 'Contact'].includes(g.label))
            .map((group) => (
              <nav key={group.label} className="footer-col" aria-label={group.label}>
                <h3>{group.label}</h3>
                {group.items.map((item) => (
                  <Link key={item.to} to={item.to}>
                    {item.label}
                  </Link>
                ))}
              </nav>
            ))}

          <nav className="footer-col" aria-label="More">
            <h3>Explore</h3>
            {corpNav
              .filter((g) => ['Our Ecosystem', 'Sports & Talent', 'Commercial', 'Media & News', 'Investors'].includes(g.label))
              .map((g) => (
                <Link key={g.to} to={g.to}>
                  {g.label}
                </Link>
              ))}
            <a href={`${API_ORIGIN}/admin/login`}>Admin sign in</a>
          </nav>
        </div>

        <hr className="rule-gold" />

        <div className="footer-bottom">
          <span>
            © {year} {BRAND.legalName}. All rights reserved.
          </span>
          <div className="footer-legal">
            <Link to="/privacy">{t('nav.privacy')}</Link>
            <Link to="/terms">{t('nav.terms')}</Link>
            <Link to="/legal-centre/cookie-policy">Cookie settings</Link>
            <Link to="/legal-centre/accessibility-statement">Accessibility</Link>
            <Link to="/legal-centre">Legal &amp; policies</Link>
          </div>
          <span className="footer-motto">{BRAND.descriptor}</span>
        </div>
      </div>
    </footer>
  );
}
