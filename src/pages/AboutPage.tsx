import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/Reveal';
import { Touchline } from '../components/Touchline';
import { Download } from '../components/Download';
import { BRAND } from '../lib/brand';
import './AboutPage.css';

const faqs = [
  {
    q: 'What is Afrisport Connect?',
    a: `${BRAND.name} is ${BRAND.shortDescription} Official website: ${BRAND.domain}.`,
  },
  {
    q: 'Who founded Afrisport Connect?',
    a: `${BRAND.name} was founded by ${BRAND.founder.name}, ${BRAND.founder.jobTitle}.`,
  },
  {
    q: 'Where is Afrisport Connect based?',
    a: `${BRAND.name} is based in ${BRAND.foundingLocation}, serving football communities across Africa.`,
  },
];

const clubFacts = [
  { value: String(BRAND.foundedYear), label: 'Founded' },
  { value: '54', label: 'African markets in scope' },
  { value: '12', label: 'Stakeholder domains' },
  { value: '1', label: 'Game that connects them all' },
];

const squad = [
  'Fans & communities',
  'Clubs & chapters',
  'Athletes & talent pathways',
  'Businesses, sponsors & investors',
];

const initials = BRAND.founder.name
  .split(' ')
  .map((part) => part[0])
  .join('');

export function AboutPage() {
  return (
    <>
      <Seo
        title="About"
        description={`About ${BRAND.name}: founded by ${BRAND.founder.name}, ${BRAND.founder.jobTitle}. ${BRAND.shortDescription}`}
        path="/about"
      />

      <PageHero
        eyebrow="About Afrisport Connect"
        title="Africa's football digital ecosystem."
        copy={`${BRAND.name} connects fans, athletes, clubs, businesses, investors and communities through technology, innovation and opportunity.`}
        image="/images/grassroots-huddle.jpg"
        imagePosition="40%"
        ctaHref="/signup"
        ctaLabel="Join Afrisport Connect"
        secondaryHref="/platform"
        secondaryLabel="Explore the platform"
      />

      <section className="about-club">
        <div className="shell">
          <Reveal className="scoreboard about-scoreboard" dir="scale">
            {clubFacts.map((fact) => (
              <div key={fact.label} className="scoreboard-cell">
                <span className="scoreboard-value">{fact.value}</span>
                <span className="scoreboard-label">{fact.label}</span>
              </div>
            ))}
          </Reveal>

          <div className="section-head">
            <Reveal className="eyebrow" dir="left">
              The club
            </Reveal>
            <Reveal>
              <h2 className="display">
                Who we are, and <span className="accent">who we play for.</span>
              </h2>
              <p>Built in {BRAND.foundingLocation}, for football communities across the continent.</p>
            </Reveal>
          </div>

          <div className="about-lineup">
            <Reveal as="article" className="about-captain" dir="left">
              <span className="about-captain-initials" aria-hidden="true">
                {initials}
              </span>
              <span className="tag">Captain</span>
              <h3 className="display">{BRAND.founder.name}</h3>
              <p className="about-captain-role">{BRAND.founder.jobTitle}</p>
              <p>{BRAND.founder.bio}</p>
            </Reveal>

            <Reveal as="article" className="about-mission card" dir="right" delay={80}>
              <p className="eyebrow eyebrow-green">Our mission</p>
              <p className="about-mission-lead">
                {BRAND.description} We power matchday, community, learning, marketplace, tourism
                and impact in one product — so African football communities can belong, grow and
                thrive online.
              </p>
              <h4>The squad we serve</h4>
              <ul className="about-pills">
                {squad.map((member) => (
                  <li key={member}>{member}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <Touchline />

      <section className="about-faq-section" id="faq">
        <div className="shell">
          <div className="section-head">
            <Reveal className="eyebrow" dir="left">
              FAQ
            </Reveal>
            <Reveal>
              <h2 className="display">
                Common <span className="accent">questions.</span>
              </h2>
            </Reveal>
          </div>

          <div className="about-faq">
            {faqs.map((item, i) => (
              <Reveal key={item.q} delay={i * 70}>
                <details className="about-faq-item" open={i === 0}>
                  <summary>
                    <h3>{item.q}</h3>
                  </summary>
                  <p>{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>

          <p className="about-contact">
            Press &amp; partnerships: <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            {' · '}
            <Link to="/platform">Platform overview</Link>
            {' · '}
            <Link to="/download">Get the app</Link>
          </p>
        </div>
      </section>

      <Download />
    </>
  );
}
