import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';
import { EnquiryForm } from './EnquiryForm';
import { AdShowcase } from './AdShowcase';
import { NewsList } from './NewsList';
import type { Action, Block, PageDef } from './content';
import { media } from '../lib/media';
import './corp.css';

/** Relevant photo pools per section, so a page never reuses one image. */
const pools: Record<string, string[]> = {
  about: [media.governanceMeeting, media.stadiumWide, media.africaLandscape, media.deliveryTeam, media.pitchAerial],
  'our-ecosystem': [media.nightMatch, media.technologyCode, media.womenFootball, media.handshakePartner, media.commerceMerch, media.fansCelebrate],
  'super-app': [media.phoneApp, media.ticketQr, media.matchAction, media.membershipTeam, media.learningClassroom, media.designUi],
  'sports-talent': [media.youthFootball, media.streetFootball, media.womenFootball, media.bootsBall, media.grassrootsHuddle, media.duelAction],
  partnerships: [media.handshakePartner, media.stadiumTunnel, media.governanceMeeting, media.commerceMerch, media.stadiumWide],
  commercial: [media.commerceMerch, media.ticketQr, media.fansCelebrate, media.handshakePartner, media.stadiumWide],
  media: [media.fansCelebrate, media.stadiumTunnel, media.nightMatch, media.referenceLibrary, media.matchAction],
  'impact-csr': [media.grassrootsHuddle, media.youthFootball, media.womenFootball, media.streetFootball, media.learningClassroom],
  investors: [media.investmentCapital, media.pitchAerial, media.stadiumWide, media.technologyCode, media.handshakePartner],
  contact: [media.stadiumTunnel, media.phoneApp, media.fansCelebrate],
  'legal-centre': [media.legalJustice, media.trustSecurity],
};
const fallbackPool = [media.stadiumWide, media.matchAction, media.fansCelebrate, media.pitchAerial];

function Photo({ src, alt = '' }: { src: string; alt?: string }) {
  return (
    <figure className="corp-photo">
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

export function ActionLink({ a, variant = 'green' }: { a: Action; variant?: 'green' | 'gold' | 'ghost' }) {
  const cls = `button button-${variant}`;
  return a.to.startsWith('http') ? (
    <a className={cls} href={a.to}>
      {a.label}
    </a>
  ) : (
    <Link className={cls} to={a.to}>
      {a.label} <span aria-hidden="true">→</span>
    </Link>
  );
}

function Head({ eyebrow, heading, intro }: { eyebrow?: string; heading?: string; intro?: string }) {
  if (!eyebrow && !heading) return null;
  return (
    <div className="corp-head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {heading && <h2 className="display">{heading}</h2>}
      {intro && <p className="lede">{intro}</p>}
    </div>
  );
}

function Banner({ src }: { src: string }) {
  return (
    <figure className="corp-photo corp-banner">
      <img src={src} alt="" loading="lazy" />
    </figure>
  );
}

function BlockView({ b, pic, flip, pool }: { b: Block; pic: string; flip: boolean; pool: string[] }) {
  switch (b.t) {
    case 'text':
      return (
        <section className="corp-section">
          <div className={`shell corp-split${flip ? ' flip' : ''}`}>
            <div>
              <Head eyebrow={b.eyebrow} heading={b.heading} />
              {b.body.map((p, i) => (
                <p key={i} className="corp-body">
                  {p}
                </p>
              ))}
            </div>
            <Photo src={pic} />
          </div>
        </section>
      );
    case 'cards':
      return (
        <section className="corp-section corp-alt">
          <div className="shell">
            <Head eyebrow={b.eyebrow} heading={b.heading} intro={b.intro} />
            <Reveal as="ul" stagger className={`corp-cards cols-${b.cols ?? 3}`}>
              {b.items.map((c, n) => (
                <li key={c.title} className="corp-card corp-card-photo">
                  <img src={pool[(n + 1) % pool.length]} alt="" loading="lazy" />
                  <h3>{c.to ? <Link to={c.to}>{c.title}</Link> : c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      );
    case 'list':
      return (
        <section className="corp-section">
          <div className={`shell corp-split${flip ? ' flip' : ''}`}>
            <div>
              <Head eyebrow={b.eyebrow} heading={b.heading} intro={b.intro} />
              <Reveal as="ul" stagger className="corp-list">
                {b.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </Reveal>
            </div>
            <Photo src={pic} />
          </div>
        </section>
      );
    case 'table':
      return (
        <section className="corp-section">
          <div className="shell corp-narrow">
            <Banner src={pic} />
            <Head heading={b.heading} intro={b.intro} />
            <div className="corp-table-wrap">
              <table className="corp-table">
                <thead>
                  <tr>
                    {b.head.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) => (i === 0 ? <th key={i}>{c}</th> : <td key={i}>{c}</td>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {b.note && <p className="corp-muted">{b.note}</p>}
          </div>
        </section>
      );
    case 'faq':
      return (
        <section className="corp-section">
          <div className="shell corp-narrow">
            <Banner src={pic} />
            <Head heading={b.heading} />
            {b.items.map((f) => (
              <details key={f.q} className="corp-faq">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      );
    case 'ads':
      return (
        <section className="corp-section">
          <div className="shell">
            <Head eyebrow={b.eyebrow} heading={b.heading} intro={b.intro} />
            <AdShowcase />
          </div>
        </section>
      );
    case 'notice':
      return (
        <section className="corp-section corp-tight">
          <div className="shell corp-narrow">
            <p className="corp-notice">{b.body}</p>
          </div>
        </section>
      );
    case 'form':
      return (
        <section className="corp-section corp-alt">
          <div className="shell corp-narrow">
            <Banner src={pic} />
            <Head heading={b.heading} intro={b.body} />
            <EnquiryForm form={b.form} />
          </div>
        </section>
      );
    case 'news':
      return (
        <section className="corp-section">
          <div className="shell">
            <Head heading={b.heading} />
            <NewsList limit={9} />
          </div>
        </section>
      );
    case 'cta':
      return (
        <section className="corp-section corp-cta plate-dark" style={{ backgroundImage: `linear-gradient(rgba(28,31,34,.86), rgba(28,31,34,.9)), url(${pic})` }}>
          <div className="shell corp-narrow">
            <h2 className="display">{b.heading}</h2>
            {b.body && <p>{b.body}</p>}
            <div className="corp-actions">
              {b.actions.map((a, i) => (
                <ActionLink key={a.to + a.label} a={a} variant={i === 0 ? 'gold' : 'ghost'} />
              ))}
            </div>
          </div>
        </section>
      );
  }
}

export function CorpPage({ def }: { def: PageDef }) {
  const [a1, a2] = def.actions ?? [];
  const seg = def.path.split('/')[1] ?? '';
  const pool = (pools[seg] ?? fallbackPool).filter((p) => p !== def.image);
  if (!pool.length) pool.push(...fallbackPool);
  return (
    <>
      <Seo title={def.title} description={def.lede} path={def.path} />
      <PageHero
        eyebrow={def.eyebrow}
        title={def.title}
        copy={def.lede}
        image={def.image}
        ctaHref={a1?.to}
        ctaLabel={a1?.label}
        secondaryHref={a2?.to}
        secondaryLabel={a2?.label}
      />
      {def.blocks.map((b, i) => (
        <Reveal key={i} dir={i % 2 ? 'left' : 'up'}>
          <BlockView b={b} pic={pool[i % pool.length]} flip={i % 2 === 1} pool={pool} />
        </Reveal>
      ))}
    </>
  );
}

/** §13.4 — dedicated page per policy; text is published only after counsel approves it. */
export function PolicyStub({ title }: { title: string }) {
  return (
    <CorpPage
      def={{
        path: '/legal-centre',
        eyebrow: 'Legal & policy centre',
        title,
        lede: 'This document is being finalised.',
        image: '/images/legal-justice.jpg',
        blocks: [
          { t: 'notice', body: 'This policy is pending review and approval by qualified counsel and will be published here once approved. Until then, see our Privacy Policy and Terms.' },
          { t: 'cta', heading: 'Questions?', actions: [{ label: 'Contact us', to: '/contact' }, { label: 'All policies', to: '/legal-centre' }] },
        ],
      }}
    />
  );
}
