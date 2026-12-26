import { usePartners } from './usePartners';
import './partners.css';

const rel = 'noreferrer noopener sponsored';

/** Advertising page: partner campaigns shown as the ad formats we sell (billboard, featured profile, tiles). */
export function AdShowcase() {
  const { partners, click } = usePartners();
  const hero = partners.slice(0, 3);
  const rest = partners.slice(3);
  return (
    <div className="pm-wrap">
      <p className="pm-label">Live partner campaigns · Homepage billboards</p>
      <div className="pm-heroes">
        {hero.map((p, n) => (
          <a key={p.name} className={`pm-hero v${n}`} href={p.url} target="_blank" rel={rel} onClick={() => click(p.id)}>
            <span className="pm-hero-logo" style={p.bg ? { background: p.bg } : undefined}>
              <img src={p.logo} alt={`${p.name} logo`} loading="lazy" />
            </span>
            <span className="pm-hero-copy">
              <small>{p.tag}</small>
              <strong>{p.name}</strong>
              <span>{p.blurb}</span>
              <em>Visit website <i aria-hidden="true">→</i></em>
            </span>
            <b className="pm-badge">Sponsored</b>
          </a>
        ))}
      </div>

      <p className="pm-label">Featured partner profiles</p>
      <div className="pm-tiles">
        {rest.map((p) => (
          <a key={p.name} className="pm-tile" href={p.url} target="_blank" rel={rel} onClick={() => click(p.id)}>
            <span className="pm-tile-logo" style={p.bg ? { background: p.bg } : undefined}>
              <img src={p.logo} alt={`${p.name} logo`} loading="lazy" />
            </span>
            <small>{p.tag}</small>
            <strong>{p.name}</strong>
            <span>{p.blurb}</span>
            <em>Learn more <i aria-hidden="true">→</i></em>
          </a>
        ))}
      </div>

      <p className="pm-label">Newsletter &amp; app placements</p>
      <div className="pm-strip">
        {partners.slice(0, 4).map((p) => (
          <a key={p.name} href={p.url} target="_blank" rel={rel} onClick={() => click(p.id)}>
            <span style={p.bg ? { background: p.bg } : undefined}>
              <img src={p.logo} alt="" loading="lazy" />
            </span>
            <span className="pm-strip-text">
              <small>Presented by</small>
              <strong>{p.name}</strong>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
