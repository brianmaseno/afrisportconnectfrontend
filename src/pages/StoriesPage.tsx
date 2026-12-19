import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Counter } from '../components/Counter';
import { Seo } from '../components/Seo';
import { StoryPhoto } from '../components/StoryPhoto';
import { media } from '../lib/media';
import { BRAND } from '../lib/brand';
import { ruthPhotos, ruthStory } from '../lib/community';
import './StoriesPage.css';

/* --------------------------------------------------------------------------
   /stories — index
   -------------------------------------------------------------------------- */

export function StoriesPage() {
  return (
    <>
      <Seo
        title="Stories"
        description={`Stories from ${BRAND.name}: the athletes and people we sponsor and stand behind, starting with Kenyan strongwoman Ruth Ngei.`}
        path="/stories"
      />

      <PageHero
        eyebrow="Stories"
        title="The people behind the numbers."
        copy="Athletes we sponsor, communities we stand with and the work it takes to get there. Told properly."
        image={media.bootsTurf}
        imagePosition="60%"
        ctaHref={ruthStory.to}
        ctaLabel="Read Ruth's story"
        secondaryHref="/events"
        secondaryLabel="See our events"
      />

      <section className="stories-index">
        <div className="shell">
          <div className="section-head">
            <Reveal className="eyebrow" dir="left">
              Featured story
            </Reveal>
            <Reveal>
              <h2 className="display">
                One of <span className="accent">our own.</span>
              </h2>
              <p>
                We sponsored Ruth Ngei on her road to the Static Monsters finals. This is how she
                got there.
              </p>
            </Reveal>
          </div>

          <Reveal as="article" className="story-feature" dir="scale">
            <Link to={ruthStory.to} className="story-feature-link" data-tilt>
              <div className="story-feature-visual">
                <StoryPhoto
                  src={ruthPhotos.portrait}
                  alt="Ruth Ngei"
                  fallback={
                    <span className="story-numeral" aria-hidden="true">
                      55
                    </span>
                  }
                />
                <span className="tag">{ruthStory.kicker}</span>
              </div>
              <div className="story-feature-copy">
                <p className="eyebrow">{ruthStory.name}, 55 · Nairobi</p>
                <h3 className="display">{ruthStory.title}</h3>
                <p>{ruthStory.summary}</p>
                <ul className="story-feature-stats">
                  <li>
                    <b>1st</b> in Africa
                  </li>
                  <li>
                    <b>81kg</b> log press
                  </li>
                  <li>
                    <b>280kg</b> deadlift
                  </li>
                </ul>
                <span className="link-arrow">
                  Read the full story <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </Reveal>

          <Reveal className="stories-more">
            <p>
              More stories are on the way. Know an athlete or a community we should be backing?{' '}
              <a href={`mailto:${BRAND.email}?subject=${encodeURIComponent('Story suggestion')}`}>
                Tell us about them
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* --------------------------------------------------------------------------
   /stories/ruth-ngei
   Written in our own words. Facts and the two short quotes come from Business
   Daily's profile, which is credited and linked at the foot of the piece.
   -------------------------------------------------------------------------- */

const scoreboard = [
  { to: 1, suffix: 'st', label: 'In Africa at the Static Monsters qualifiers' },
  { to: 280, suffix: 'kg', label: 'Elephant-bar deadlift in training' },
  { to: 81, suffix: 'kg', label: 'Log press at the qualifiers' },
  { to: 32, suffix: 'kg', label: 'Clear of second place at the qualifiers' },
];

const timeline = [
  { when: 'Age 48', what: 'Walks into a gym for the first time, days before turning 49. Starts with 1kg dumbbells.' },
  { when: 'Early years', what: "Discovers strongman and is named Kenya's Strongest Woman in her category." },
  { when: 'Age 50–51', what: 'Steps away from training for two years to care for a family member.' },
  { when: 'Age 52', what: 'Returns with coach Gabriel Wanyama. First powerlifting meet: 70 / 145 / 175kg.' },
  { when: 'Age 55', what: 'Wins her class at the Static Monsters qualifiers in South Africa. First in Africa.' },
];

const firstMeet = [
  { lift: 'Bench press', kg: 70 },
  { lift: 'Squat', kg: 145 },
  { lift: 'Deadlift', kg: 175 },
];

export function RuthStoryPage() {
  return (
    <>
      <Seo
        title="Ruth Ngei: The game of numbers"
        description="At 55, Kenyan strongwoman Ruth Ngei finished first in Africa at the Static Monsters qualifiers. Afrisport Connect sponsored her road to the finals in the USA. This is her story."
        path={ruthStory.to}
        type="article"
      />

      <article className="story">
        <header className="story-hero plate-dark grain">
          <div className="shell story-hero-grid">
            <div className="story-hero-copy">
              <Reveal as="div" className="story-crumbs" dir="none">
                <Link to="/stories">Stories</Link>
                <span aria-hidden="true">/</span>
                Ruth Ngei
              </Reveal>

              <Reveal delay={60}>
                <span className="tag">{ruthStory.kicker}</span>
                <h1 className="display story-title">
                  The game of <em className="shimmer">numbers.</em>
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="story-deck">
                  Ruth Ngei picked up her first dumbbell days before she turned 49. Six years on
                  she is the strongest woman in Africa in her class, and still adding plates.
                </p>
                <ul className="story-meta">
                  <li>Ruth Ngei, 55</li>
                  <li>Nairobi, Kenya</li>
                  <li>Strongwoman &amp; powerlifter</li>
                </ul>
              </Reveal>
            </div>

            <Reveal className="story-hero-visual" dir="right" delay={120}>
              <StoryPhoto
                src={ruthPhotos.portrait}
                alt="Ruth Ngei"
                className="story-portrait"
                fallback={
                  <div className="story-hero-numeral" aria-hidden="true">
                    <span>55</span>
                    <small>years strong</small>
                  </div>
                }
              />
            </Reveal>
          </div>
          <span className="kit-stripe story-hero-stripe" aria-hidden="true" />
        </header>

        <div className="shell story-scoreboard-wrap">
          <Reveal className="scoreboard" dir="scale">
            {scoreboard.map((cell) => (
              <div key={cell.label} className="scoreboard-cell">
                <Counter to={cell.to} suffix={cell.suffix} className="scoreboard-value" />
                <span className="scoreboard-label">{cell.label}</span>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="shell story-body">
          <Reveal as="section" className="story-chapter">
            <span className="story-chapter-n" aria-hidden="true">
              01
            </span>
            <h2>It started with one kilogram.</h2>
            <p className="lede">
              When most people her age are easing off, Ruth Ngei is loading the bar. She calls
              strength sport her game of numbers, and the numbers keep moving her way.
            </p>
            <p>
              None of it was the plan. In 2019, a few days before her 49th birthday, Ruth walked
              into a gym for the first time. She was not chasing medals. She wanted to lose
              weight, and brisk walks and a new diet had stopped working. Her first dumbbells
              weighed one kilogram. Then five. Then seven and a half.
            </p>
            <p>
              What she noticed was how quickly hard became easy. A weight that punished her one
              week felt light a few weeks later. She had never heard of strongman or powerlifting.
              Before long she was competing in both, and she went on to be named Kenya&apos;s
              Strongest Woman in her category.
            </p>
          </Reveal>

          <StoryPhoto
            src={ruthPhotos.training}
            alt="Ruth Ngei training in the gym"
            className="story-inline-photo"
            caption="Four sessions a week. No shortcuts."
          />

          <Reveal as="section" className="story-chapter">
            <span className="story-chapter-n" aria-hidden="true">
              02
            </span>
            <h2>Two years away. Then stronger.</h2>
            <p>
              Then life took her out of the gym altogether. A family member needed surgery, and
              care afterwards. For two years the barbell waited while Ruth looked after someone
              else&apos;s recovery.
            </p>
            <p>
              She came back at 52 with a coach, Gabriel Wanyama, and a new obsession: technique.
              Her first powerlifting meet set the baseline.
            </p>

            <ul className="story-lifts" aria-label="First powerlifting meet results">
              {firstMeet.map((row) => (
                <li key={row.lift}>
                  <span>{row.lift}</span>
                  <b>
                    {row.kg}
                    <small>kg</small>
                  </b>
                </li>
              ))}
            </ul>

            <p>
              By her own count, nobody in her age category has out-lifted her since. The setbacks
              that followed, a lost placing here, a torn muscle there, became lessons instead of
              endings. Each one sent her back to fix a specific thing.
            </p>
          </Reveal>

          <Reveal as="figure" className="story-quote">
            <blockquote>
              They tell us scientifically that once you get to 40, you don&apos;t grow muscle; you
              get weaker. I have built more muscle now than before.
            </blockquote>
            <figcaption>Ruth Ngei, speaking to Business Daily</figcaption>
          </Reveal>

          <Reveal as="section" className="story-chapter">
            <span className="story-chapter-n" aria-hidden="true">
              03
            </span>
            <h2>First in Africa.</h2>
            <p>
              At 55, Ruth travelled to South Africa for the Static Monsters qualifiers and left
              with three firsts: first in her age category, first in Africa and first among all
              the women competing. Her log press stood at 81kg. In the gym she had already pulled
              a 280kg elephant-bar deadlift, with 290kg in her sights. The gap to the athlete in
              second place was 32kg.
            </p>
            <p>
              She does all of this around a full working life. Ruth is an operations manager at
              Diaspora Consulting Company and runs her own gym. She trains four times a week, hits
              150 grams of protein a day and drinks three litres of water, without exception.
            </p>
          </Reveal>

          <StoryPhoto
            src={ruthPhotos.lifting}
            alt="Ruth Ngei lifting"
            className="story-inline-photo"
            caption="The elephant bar: lifted from the knees, counted in hundreds."
          />

          <Reveal as="section" className="story-callout">
            <span className="tag">The finals</span>
            <h2>
              She earned her place in the USA. <span className="accent">She could not make the trip.</span>
            </h2>
            <p>
              Those qualifying lifts earned Ruth a place at the Static Monsters finals in the
              United States, and Afrisport Connect was proud to sponsor her road there. She
              trained for it. She was ready for it.
            </p>
            <p>
              In the end, circumstances beyond her control meant Ruth was not able to travel, and
              the finals went ahead without her. It is not the ending any of us wanted. But her
              place was earned lift by lift, and nothing about that changes. The numbers stand,
              and so does our belief in her.
            </p>
          </Reveal>

          <Reveal as="section" className="story-chapter">
            <span className="story-chapter-n" aria-hidden="true">
              04
            </span>
            <h2>Why we are in her corner.</h2>
            <p>
              Afrisport Connect exists to connect African sport to opportunity. Ruth is the
              reason that matters. The talent and the discipline are already here, in gyms and on
              pitches across the continent. What is too often missing is the backing.
            </p>
            <p>
              We backed Ruth because she rewrites what people assume about age, about women in
              strength sport and about who gets to compete on a world stage. We still do.
            </p>
          </Reveal>

          <Reveal as="section" className="story-timeline" aria-label="Ruth Ngei's journey">
            <h2>The journey so far</h2>
            <ol>
              {timeline.map((step) => (
                <li key={step.when}>
                  <b>{step.when}</b>
                  <span>{step.what}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <footer className="story-foot">
            <p>
              Details and quotes in this story draw on Business Daily&apos;s profile of Ruth Ngei.{' '}
              <a href={ruthStory.sourceUrl} target="_blank" rel="noreferrer noopener">
                Read the original on Business Daily
              </a>
              .
            </p>
            <div className="story-foot-actions">
              <Link className="button button-green" to="/events">
                See our events <span aria-hidden="true">→</span>
              </Link>
              <Link className="button button-outline" to="/stories">
                All stories
              </Link>
            </div>
          </footer>
        </div>
      </article>
    </>
  );
}
