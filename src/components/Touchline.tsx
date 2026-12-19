import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { StoryPhoto } from './StoryPhoto';
import { aviationSportsDay, ruthPhotos, ruthStory } from '../lib/community';
import './Touchline.css';

/** Events + stories teaser: proof that the brand turns up in real life. */
export function Touchline() {
  return (
    <section className="touchline plate-dark grain" id="touchline">
      <div className="shell">
        <div className="section-head">
          <Reveal className="eyebrow" dir="left">
            From the touchline
          </Reveal>
          <Reveal>
            <h2 className="display">
              We don&apos;t just build for sport. <span className="accent">We show up.</span>
            </h2>
            <p>
              On the grass at community tournaments and in the corner of the athletes we believe
              in. This is Afrisport Connect off the screen.
            </p>
          </Reveal>
        </div>

        <div className="touchline-grid">
          <Reveal as="article" className="touchline-card touchline-event" dir="left">
            <Link to="/events" className="touchline-link" data-tilt>
              <img
                src={aviationSportsDay.cover}
                alt="The winning team lifting the trophy at Aviation Sports Day"
                loading="lazy"
                decoding="async"
              />
              <div className="touchline-copy">
                <span className="tag tag-live">Event · {aviationSportsDay.role}</span>
                <h3>{aviationSportsDay.title}</h3>
                <p>{aviationSportsDay.summary}</p>
                <em>
                  See the gallery <span aria-hidden="true">→</span>
                </em>
              </div>
            </Link>
          </Reveal>

          <Reveal as="article" className="touchline-card touchline-story" dir="right" delay={90}>
            <Link to={ruthStory.to} className="touchline-link" data-tilt>
              <StoryPhoto
                src={ruthPhotos.portrait}
                alt="Ruth Ngei"
                className="touchline-story-photo"
                fallback={
                  <span className="touchline-numeral" aria-hidden="true">
                    55
                  </span>
                }
              />
              <div className="touchline-copy">
                <span className="tag">Story · Sponsored athlete</span>
                <h3>
                  {ruthStory.name}: <span className="accent">{ruthStory.title}</span>
                </h3>
                <p>{ruthStory.summary}</p>
                <em>
                  Read her story <span aria-hidden="true">→</span>
                </em>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
