import { Link } from 'react-router-dom';
import { Vision } from '../components/Vision';
import { Platform } from '../components/Platform';
import { Impact } from '../components/Impact';
import { Testimonial } from '../components/Testimonial';
import { Download } from '../components/Download';
import { Touchline } from '../components/Touchline';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';
import { SportsHighlights } from '../components/SportsHighlights';
import { brand, media } from '../lib/media';
import { APP_ENABLED } from '../lib/api';
import { useAuth } from '../lib/auth';
import { BRAND } from '../lib/brand';
import { aviationSportsDay } from '../lib/community';
import './HomePage.css';

const destinations = [
  {
    to: '/platform',
    title: 'Platform',
    body: 'Matches, clubs, learning, marketplace and journeys in one app.',
    image: media.matchAction,
    feature: true,
  },
  {
    to: '/commerce',
    title: 'Commerce',
    body: 'Tickets, merch, memberships and football marketplace value.',
    image: media.commerceMerch,
    feature: true,
  },
  {
    to: '/ecosystem',
    title: 'Ecosystem',
    body: 'Fans, players, clubs, sponsors and institutions—connected.',
    image: media.nightMatch,
  },
  {
    to: '/governance',
    title: 'Governance',
    body: 'Board, leadership, committees and the PMO that deliver with discipline.',
    image: media.governanceMeeting,
  },
  {
    to: '/roadmap',
    title: 'Roadmap',
    body: 'Eight phases from mobilisation to continental optimisation.',
    image: media.pitchAerial,
  },
  {
    to: '/investment',
    title: 'Investment',
    body: 'Funding channels, CapEx/OpEx and long-term sustainability.',
    image: media.investmentCapital,
  },
  {
    to: '/resilience',
    title: 'Resilience',
    body: 'Risk, continuity, crisis leadership and recovery.',
    image: media.stadiumTunnel,
  },
  {
    to: '/impact',
    title: 'Impact',
    body: 'MEL, ESG and outcomes beyond downloads and revenue.',
    image: media.grassrootsHuddle,
  },
  {
    to: '/delivery',
    title: 'Delivery',
    body: 'CEDS playbook—discover to operate with one handbook.',
    image: media.deliveryTeam,
  },
  {
    to: '/reference',
    title: 'Reference',
    body: 'Frameworks, models, checklist and master index.',
    image: media.referenceLibrary,
  },
  {
    to: '/trust',
    title: 'Trust',
    body: 'Identity, privacy, security and resilience by design.',
    image: media.trustSecurity,
  },
];

const membershipBenefits = [
  {
    title: 'Carry your Fan Passport',
    description: 'Your digital supporter identity, with a place to collect badges and record your football journey.',
    image: media.ticketQr,
  },
  {
    title: 'Find your football community',
    description: 'Follow clubs, discover local chapters and see what’s happening around the game.',
    image: media.fansCelebrate,
  },
  {
    title: 'Unlock member benefits',
    description: 'Explore plans with rewards, marketplace discounts and invitations to member events.',
    image: media.matchAction,
  },
];

const footballDestinations = [
  {
    title: 'Match Centre',
    description: 'Fixtures, results and standings.',
    image: media.nightMatch,
    to: APP_ENABLED ? '/app/matches' : '/platform',
  },
  {
    title: 'Clubs & teams',
    description: 'Find clubs and follow your team.',
    image: media.membershipTeam,
    to: APP_ENABLED ? '/app/clubs' : '/ecosystem',
  },
  {
    title: 'Sports events',
    description: 'Community tournaments and matchday galleries.',
    image: aviationSportsDay.cover,
    to: '/events',
  },
  {
    title: 'Athlete stories',
    description: 'Meet the people behind the performances.',
    image: media.womenFootball,
    to: '/stories',
  },
  {
    title: 'Fan Passport',
    description: 'Carry your supporter identity.',
    image: media.fansCelebrate,
    to: '/signup',
  },
];

const membershipQuestions = [
  {
    question: 'What is the Fan Passport?',
    answer: 'It’s your digital Afrisport Connect supporter identity. Use it to keep your football activity and achievements together as you take part in the community.',
  },
  {
    question: 'Can I start for free?',
    answer: 'Yes. The Free plan includes the Fan Passport, club news, fixtures and community access.',
  },
  {
    question: 'Where can I compare membership benefits?',
    answer: 'The membership page lists current plans, prices and what’s included with each tier.',
  },
];

export function HomePage() {
  const { isAuthenticated } = useAuth();
  const passportLink = APP_ENABLED ? (isAuthenticated ? '/app/passport' : '/signup') : '/download';

  return (
    <>
      <Seo
        description={`${BRAND.description} Founded by ${BRAND.founder.name}. Official site ${BRAND.domain}.`}
        path="/"
      />
      <section className="supporter-hero" aria-labelledby="supporter-heading">
        <picture className="supporter-hero-image">
          <source media="(max-width: 680px)" srcSet="/images/football-floodlights-mobile.webp" />
          <img src="/images/football-floodlights.webp" alt="" fetchPriority="high" decoding="async" />
        </picture>
        <div className="shell supporter-hero-inner">
          <div className="supporter-hero-copy">
            <h1 id="supporter-heading">African football <em>lives here.</em></h1>
            <p>Follow the games, catch the highlights and find your people in football.</p>
            <div className="supporter-actions">
              <Link className="button button-gold" to={footballDestinations[0].to}>Explore matches <span aria-hidden="true">↗</span></Link>
              <a className="button supporter-outline" href="#highlights">Watch highlights</a>
            </div>
          </div>
        </div>
      </section>

      <nav className="supporter-links" aria-label="Homepage sections">
        <div className="shell">
          <a href="#football">Explore football</a>
          <a href="#highlights">Highlights</a>
          <Link to="/events">Events</Link>
          <Link to="/stories">Stories</Link>
          <a href="#member-benefits">Member benefits</a>
        </div>
      </nav>

      <SportsHighlights />

      <section id="football" className="home-football" aria-labelledby="football-heading">
        <div className="shell">
          <div className="supporter-section-heading">
            <h2 id="football-heading">Explore football</h2>
          </div>
          <div className="home-football-grid">
            {footballDestinations.map(({ title, description, image, to }) => (
              <article key={title}>
                <Link className="home-football-card" to={to === '/signup' ? passportLink : to}>
                  <img src={image} alt="" loading="lazy" decoding="async" />
                  <div className="home-football-card-copy">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <span aria-hidden="true">↗</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          <a className="home-football-credit" href="https://www.magnific.com/free-photo/happy-football-players_13257509.htm">Team photo by Magnific (Freepik)</a>
        </div>
      </section>

      <Touchline />

      <section id="member-benefits" className="supporter-benefits">
        <div className="shell">
          <div className="supporter-section-heading supporter-membership-heading">
            <div>
              <h2>Make the game yours.</h2>
              <p>Start with the free Fan Passport and explore the membership that fits how you follow football.</p>
            </div>
            <div className="supporter-passport" aria-hidden="true">
              <div className="supporter-passport-top">
                <img src={brand.mark} width="42" height="42" alt="" />
                <span>Afrisport Connect</span>
              </div>
              <div className="supporter-passport-name">Fan<br />Passport</div>
              <span className="supporter-passport-label">Digital membership</span>
            </div>
          </div>
          <div className="supporter-benefit-grid">
            {membershipBenefits.map((benefit) => (
              <article key={benefit.title} className="supporter-benefit">
                <img src={benefit.image} alt="" loading="lazy" decoding="async" />
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="supporter-compare">
            <Link className="button button-green" to="/pricing">Compare membership plans <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section id="membership-faq" className="supporter-faq">
        <div className="shell supporter-faq-inner">
          <h2>Membership FAQs</h2>
          <div>
            {membershipQuestions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Vision />
      <section className="home-destinations" aria-label="Explore Afrisport Connect">
        <div className="shell">
          <div className="section-head">
            <Reveal className="eyebrow" dir="left">
              Explore
            </Reveal>
            <Reveal>
              <h2 className="display">
                Go deeper — <span className="accent">page by page.</span>
              </h2>
              <p>Product, people, technology and trust each get their own stage.</p>
            </Reveal>
          </div>

          <Reveal className="home-dest-grid" stagger>
            {destinations.map((item) => (
              <article
                key={item.to}
                className={`home-dest${item.feature ? ' home-dest-feature' : ''}`}
              >
                <Link to={item.to} className="home-dest-link" data-tilt>
                  <img src={item.image} alt="" loading="lazy" decoding="async" />
                  <div className="home-dest-copy">
                    <strong>{item.title}</strong>
                    <span>{item.body}</span>
                    <em aria-hidden="true">Explore →</em>
                  </div>
                </Link>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <Platform />
      <Impact />
      <Testimonial />
      <Download />
    </>
  );
}
