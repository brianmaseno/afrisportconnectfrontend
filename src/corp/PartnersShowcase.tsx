import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { usePartners } from './usePartners';
import './partners.css';

/** Home page: classy dark showcase — two slow logo marquees running in opposite directions. */
export function PartnersShowcase() {
  const { partners, click } = usePartners();
  const mid = Math.ceil(partners.length / 2);
  const rows = [partners.slice(0, mid), partners.slice(mid)];
  return (
    <section className="ps" id="partners-ads">
      <div className="ps-glow" aria-hidden="true" />
      <div className="shell">
        <Reveal className="ps-head">
          <p className="eyebrow">Partners & sponsors</p>
          <h2 className="display">
            Powered by partnerships. <span className="accent">United by purpose.</span>
          </h2>
          <p>
            We work with organisations that share our ambition to develop sports, unlock opportunities and create lasting value.
          </p>
        </Reveal>
      </div>

      <div className="ps-rows">
        {rows.map((row, r) => (
          <div className="ps-marquee" key={r}>
            <div className={`ps-track${r ? ' rev' : ''}`}>
              {[...row, ...row, ...row, ...row].map((p, n) => (
                <a
                  key={n}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer noopener sponsored"
                  aria-label={p.name}
                  tabIndex={n < row.length ? 0 : -1}
                  style={p.bg ? { background: p.bg } : undefined}
                  onClick={() => click(p.id)}
                >
                  <img src={p.logo} alt={n < row.length ? `${p.name} logo` : ''} loading="lazy" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="shell">
        <div className="ps-actions">
          <Link className="button button-gold" to="/partners">
            Meet all our partners <span aria-hidden="true">→</span>
          </Link>
          <Link className="button button-ghost" to="/partnerships/apply">
            Become a partner
          </Link>
        </div>
      </div>
    </section>
  );
}
