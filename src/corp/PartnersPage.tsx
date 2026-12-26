import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';
import { media } from '../lib/media';
import { usePartners } from './usePartners';
import './partners.css';

const categories = [
  'Strategic Partners',
  'Corporate Partners',
  'Official Sponsors',
  'Technology Partners',
  'Media Partners',
  'Institutional Partners',
  'Development Partners',
  'Government and Public-Sector Partners',
  'Education and Research Partners',
  'Community Partners',
];

const why = [
  { t: 'Visibility', b: 'Put your brand in front of fans, athletes, clubs and communities across the AfriSport Connect web and mobile app.' },
  { t: 'Shared value', b: 'Partnerships built on shared objectives, measurable value, innovation and inclusion.' },
  { t: 'Real impact', b: 'Connect your brand to youth, women and community programmes that use sport for good.' },
];

/** /partners — the partner directory. */
export function PartnersPage() {
  const { partners, click } = usePartners();
  return (
    <>
      <Seo
        title="Our partners"
        description="The organisations powering AfriSport Connect: partners, sponsors and advertisers building the future of African sports together."
        path="/partners"
      />
      <PageHero
        eyebrow="Partners"
        title="Our partners"
        copy="Powered by partnerships. United by purpose. Meet the organisations contributing to the AfriSport Connect ecosystem."
        image={media.handshakePartner}
        ctaHref="/partnerships/apply"
        ctaLabel="Become a partner"
        secondaryHref="/commercial/advertising"
        secondaryLabel="Advertise with us"
      />

      <section className="pp">
        <div className="shell">
          <Reveal className="ps-head dark-text">
            <p className="eyebrow">Partner directory</p>
            <h2 className="display">The organisations behind the movement</h2>
          </Reveal>
          <Reveal as="ul" stagger className="pp-list">
            {partners.map((p) => (
              <li key={p.name} className="pp-row">
                <div className="pp-logo" style={p.bg ? { background: p.bg, borderColor: p.bg } : undefined}>
                  <img src={p.logo} alt={`${p.name} logo`} loading="lazy" />
                </div>
                <div className="pp-body">
                  <span className="ps-tag">{p.tag}</span>
                  <h3>{p.name}</h3>
                  <p>{p.blurb}</p>
                  <a className="button button-green button-sm" href={p.url} target="_blank" rel="noreferrer noopener sponsored" onClick={() => click(p.id)}>
                    Visit website <span aria-hidden="true">→</span>
                  </a>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="pp pp-alt">
        <div className="shell">
          <Reveal className="ps-head dark-text">
            <p className="eyebrow">Why partner with us</p>
            <h2 className="display">Build something bigger than the game</h2>
          </Reveal>
          <Reveal as="ul" stagger className="corp-cards cols-3">
            {why.map((w) => (
              <li key={w.t} className="corp-card">
                <h3>{w.t}</h3>
                <p>{w.b}</p>
              </li>
            ))}
          </Reveal>
          <h3 className="pp-sub">Partnership categories</h3>
          <ul className="pp-chips">
            {categories.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="corp-section corp-cta plate-dark">
        <div className="shell corp-narrow">
          <h2 className="display">Let’s explore what we can achieve together.</h2>
          <p>Tell us about your organisation and the partnership you have in mind. Our team will review your enquiry and reply.</p>
          <div className="corp-actions">
            <Link className="button button-gold" to="/partnerships/apply">
              Become a partner <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-ghost" to="/partnerships/packages">
              Sponsorship packages
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
