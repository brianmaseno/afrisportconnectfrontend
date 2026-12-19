import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';
import { aviationSportsDay } from '../lib/community';
import { BRAND } from '../lib/brand';
import './EventsPage.css';

const facts = [
  { term: 'Event', detail: 'Aviation Sports Day' },
  { term: 'Our role', detail: 'Sponsor' },
  { term: 'On the pitch', detail: 'Football, friendly rivalry and a lot of noise' },
  { term: 'Full time', detail: 'Medals, prize giving and a trophy lift' },
];

const photos = aviationSportsDay.photos;

export function EventsPage() {
  // Index of the photo open in the lightbox, or null when it is closed.
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) dialog.showModal();
    if (open === null && dialog.open) dialog.close();
  }, [open]);

  const step = (by: number) =>
    setOpen((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  const current = open === null ? null : photos[open];

  return (
    <>
      <Seo
        title="Events"
        description={`Events ${BRAND.name} sponsors and attends, including Aviation Sports Day — photos, highlights and how to bring us to your tournament.`}
        path="/events"
        image={`${BRAND.url}${aviationSportsDay.cover}`}
      />

      <PageHero
        eyebrow="Events"
        title="We show up where the game is played."
        copy="Tournaments, sports days and community fixtures we sponsor and stand beside. Real pitches, real people, real noise."
        image={aviationSportsDay.cover}
        imagePosition="42%"
        ctaHref="#gallery"
        ctaLabel="See the gallery"
        secondaryHref="/stories"
        secondaryLabel="Read our stories"
      />

      <section className="event-report">
        <div className="shell">
          <div className="section-head">
            <Reveal className="eyebrow" dir="left">
              Match report
            </Reveal>
            <Reveal>
              <h2 className="display">
                Aviation <span className="accent">Sports Day.</span>
              </h2>
              <p>{aviationSportsDay.summary}</p>
            </Reveal>
          </div>

          <div className="event-report-grid">
            <Reveal className="event-report-copy" dir="left">
              <span className="tag tag-live">{aviationSportsDay.role}</span>
              <p className="lede">
                Aviation Sports Day brought the aviation community out of the hangars and onto the
                grass for a day of football, friendly rivalry and prize giving.
              </p>
              <p>
                Afrisport Connect was there as a sponsor, because this is the level where the game
                matters most: colleagues, friends and families sharing one pitch. By the final
                whistle there were medals round necks, a trophy in the air and a stage far too
                small for the celebration.
              </p>
              <a className="link-arrow" href="#gallery">
                Jump to the photos <span aria-hidden="true">↓</span>
              </a>
            </Reveal>

            <Reveal as="div" className="event-facts card" dir="right">
              <h3>Match facts</h3>
              <dl>
                {facts.map((fact) => (
                  <div key={fact.term}>
                    <dt>{fact.term}</dt>
                    <dd>{fact.detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="event-gallery plate-dark grain" id="gallery">
        <div className="shell">
          <div className="section-head">
            <Reveal className="eyebrow" dir="left">
              Gallery
            </Reveal>
            <Reveal>
              <h2 className="display">
                The day, <span className="accent">frame by frame.</span>
              </h2>
              <p>Tap any photo to open it full size.</p>
            </Reveal>
          </div>

          <Reveal className="event-mosaic" stagger>
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                className="event-shot"
                onClick={() => setOpen(i)}
                aria-label={`Open photo ${i + 1} of ${photos.length}: ${photo.alt}`}
              >
                <img
                  src={photo.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: photo.focus }}
                />
                <span className="event-shot-caption">
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  {photo.caption}
                </span>
              </button>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="event-invite">
        <div className="shell">
          <Reveal className="event-invite-panel" dir="scale">
            <div>
              <p className="eyebrow">Your event next</p>
              <h2 className="display">
                Hosting a tournament or <span className="accent">sports day?</span>
              </h2>
              <p>
                We partner with organisers who bring communities together through sport. Tell us
                about your event.
              </p>
            </div>
            <div className="event-invite-actions">
              <a
                className="button button-green"
                href={`mailto:${BRAND.email}?subject=${encodeURIComponent('Event partnership')}`}
              >
                Partner with us <span aria-hidden="true">→</span>
              </a>
              <Link className="button button-outline" to="/stories">
                Read our stories
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Native <dialog>: focus trap, Esc to close and backdrop come for free. */}
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        {current && (
          <figure className="lightbox-figure">
            <img src={current.src} alt={current.alt} />
            <figcaption>
              <span>
                {(open ?? 0) + 1} / {photos.length}
              </span>
              {current.caption}
            </figcaption>
          </figure>
        )}
        <button type="button" className="lightbox-btn lightbox-prev" onClick={() => step(-1)} aria-label="Previous photo">
          ←
        </button>
        <button type="button" className="lightbox-btn lightbox-next" onClick={() => step(1)} aria-label="Next photo">
          →
        </button>
        <button type="button" className="lightbox-btn lightbox-close" onClick={() => setOpen(null)} aria-label="Close photo viewer">
          ✕
        </button>
      </dialog>
    </>
  );
}
