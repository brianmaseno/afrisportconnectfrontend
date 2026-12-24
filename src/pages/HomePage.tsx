import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';
import { ActionLink } from '../corp/CorpPage';
import { HomeHero } from '../corp/HomeHero';
import { NewsList } from '../corp/NewsList';
import { homeCopy, pillars } from '../corp/content';
import { media } from '../lib/media';
import { APP_ENABLED } from '../lib/api';
import '../corp/corp.css';
import './HomePage.css';

const pillarPhotos = [media.matchAction, media.technologyCode, media.womenFootball, media.handshakePartner, media.commerceMerch, media.fansCelebrate, media.grassrootsHuddle, media.africaLandscape];

function Split({ children, img, flip }: { children: React.ReactNode; img: string; flip?: boolean }) {
  return (
    <div className={'shell corp-split' + (flip ? ' flip' : '')}>
      <Reveal dir={flip ? 'right' : 'left'}>{children}</Reveal>
      <Reveal dir="scale">
        <figure className="corp-photo">
          <img src={img} alt="" loading="lazy" />
        </figure>
      </Reveal>
    </div>
  );
}

/** Playbook §2: hero, introduction, pillars, Super App, partners, news, opportunities, impact, final CTA. */
export function HomePage() {
  return (
    <>
      <Seo />

      <HomeHero />
      <span id="intro" />

      <section className="corp-section">
        <Split img={media.fansCelebrate}>
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="display">A NEW ERA FOR AFRICAN SPORTS</h2>
            {homeCopy.intro.map((p) => (
              <p key={p} className="corp-body">
                {p}
              </p>
            ))}
            <ActionLink a={{ label: 'DISCOVER OUR STORY', to: '/about' }} />
          </div>
        </Split>
      </section>

      <section className="corp-section corp-alt">
        <div className="shell">
          <div className="corp-head">
            <p className="eyebrow">Our ecosystem</p>
            <h2 className="display">Eight pillars. One connected ecosystem.</h2>
          </div>
          <Reveal as="ul" stagger className="corp-cards cols-4">
            {pillars.map((p, i) => (
              <li key={p.title} className="corp-card corp-card-photo">
                <img src={pillarPhotos[i % pillarPhotos.length]} alt="" loading="lazy" />
                <h3>{p.to ? <Link to={p.to}>{p.title}</Link> : p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="corp-section home-app plate-dark">
        <div className="shell home-app-grid">
          <div>
            <p className="eyebrow">Super App</p>
            <h2 className="display">ONE APP. ONE CONNECTED SPORTS ECOSYSTEM.</h2>
            <p>{homeCopy.superApp}</p>
            <p>{homeCopy.superApp2}</p>
            <div className="corp-actions home-left">
              <ActionLink a={{ label: 'EXPLORE THE PLATFORM', to: '/super-app' }} variant="gold" />
              <ActionLink a={{ label: 'REGISTER YOUR FAN PASSPORT', to: '/super-app/fan-passport' }} variant="ghost" />
              <ActionLink a={{ label: 'ACCESS THE WEB APP', to: '/super-app/web-app' }} variant="ghost" />
              <ActionLink a={{ label: 'GET THE MOBILE APP', to: '/download' }} variant="ghost" />
            </div>
          </div>
          <img src={media.phoneApp} alt="The AfriSport Connect Super App on a phone" loading="lazy" />
        </div>
      </section>

      <section className="corp-section">
        <div className="shell corp-narrow">
          <p className="eyebrow">Partners & sponsors</p>
          <h2 className="display">POWERED BY PARTNERSHIPS. UNITED BY PURPOSE.</h2>
          <p className="corp-body">
            We work with organisations that share our ambition to develop sports, unlock opportunities and create lasting value.
            Discover the organisations and institutions contributing to our ecosystem.
          </p>
          <p className="corp-muted">Approved partner and sponsor logos appear here once permission is confirmed.</p>
          <ActionLink a={{ label: 'BECOME A PARTNER', to: '/partnerships/apply' }} />
        </div>
        <Reveal stagger className="shell home-strip">
          <img src={media.handshakePartner} alt="" loading="lazy" />
          <img src={media.stadiumTunnel} alt="" loading="lazy" />
          <img src={media.commerceMerch} alt="" loading="lazy" />
        </Reveal>
      </section>

      <section className="corp-section corp-alt">
        <div className="shell">
          <div className="corp-head">
            <p className="eyebrow">News & stories</p>
            <h2 className="display">STORIES SHAPING THE FUTURE OF SPORT</h2>
            <p className="lede">
              Explore the latest news, perspectives, athlete stories, club updates, events, partnerships and developments across
              the sports ecosystem.
            </p>
          </div>
          <NewsList limit={3} />
          <p style={{ marginTop: 22 }}>
            <ActionLink a={{ label: 'VIEW ALL NEWS', to: '/media/news' }} />
          </p>
        </div>
      </section>

      <section className="corp-section">
        <Split img={media.youthFootball}>
          <div>
          <p className="eyebrow">Opportunities</p>
          <h2 className="display">YOUR TALENT. YOUR OPPORTUNITY. YOUR FUTURE.</h2>
          <p className="corp-body">
            Discover opportunities to participate, learn, develop and contribute across the sports ecosystem. Explore athlete
            development, club engagement, coaching, mentorship, education, events and sports entrepreneurship.
          </p>
          <ActionLink a={{ label: 'EXPLORE OPPORTUNITIES', to: '/sports-talent/opportunities' }} />
          </div>
        </Split>
      </section>

      <section className="corp-section corp-alt">
        <Split img={media.grassrootsHuddle} flip>
          <div>
          <p className="eyebrow">Impact</p>
          <h2 className="display">BEYOND THE GAME. CREATING LASTING IMPACT.</h2>
          <p className="corp-body">
            We believe sport can help open doors, strengthen communities and advance inclusive development. Discover
            initiatives supporting youth, women and girls, grassroots sport, education, digital inclusion and environmental
            sustainability.
          </p>
          <div className="corp-actions home-left">
            <ActionLink a={{ label: 'EXPLORE OUR IMPACT', to: '/impact-csr' }} />
            <ActionLink a={{ label: 'SUPPORT A PROJECT', to: '/impact-csr/donate' }} variant="ghost" />
          </div>
          </div>
        </Split>
      </section>

      <section className="corp-section corp-cta plate-dark" style={{ backgroundImage: `linear-gradient(rgba(28,31,34,.84), rgba(11,110,79,.78)), url(${media.nightMatch})` }}>
        <div className="shell corp-narrow">
          <h2 className="display">THE FUTURE OF AFRICAN SPORTS IS A SHARED JOURNEY.</h2>
          <p>
            Whether you are an athlete, club, fan, investor, sponsor, institution, business or sports enthusiast, there is a
            place for you in the AfriSport Connect ecosystem.
          </p>
          <div className="corp-actions">
            <ActionLink a={{ label: 'JOIN THE ECOSYSTEM', to: APP_ENABLED ? '/signup' : '/download' }} variant="gold" />
            <ActionLink a={{ label: 'PARTNER WITH US', to: '/partnerships' }} variant="ghost" />
            <ActionLink a={{ label: 'EXPLORE THE APP', to: '/super-app' }} variant="ghost" />
          </div>
        </div>
      </section>
    </>
  );
}
