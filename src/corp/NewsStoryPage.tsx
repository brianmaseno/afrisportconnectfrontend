import { Link, Navigate, useParams } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { stories } from './news';
import './corp.css';

export function NewsStoryPage() {
  const { slug } = useParams();
  const s = stories.find((x) => x.slug === slug);
  if (!s) return <Navigate to="/media/news" replace />;
  const date = new Date(s.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <>
      <Seo title={s.title} description={s.excerpt} path={`/media/news/${s.slug}`} type="article" image={`https://afrisportconnect.com${s.image}`} />
      <article className="corp-section story">
        <div className="shell corp-narrow">
          <p className="eyebrow">
            {s.category} · {date}
          </p>
          <h1 className="display">{s.title}</h1>
          <figure className="corp-photo story-hero">
            <img src={s.image} alt={s.imageAlt} />
          </figure>
          <p className="lede">{s.excerpt}</p>
          {s.body.map((p) => (
            <p key={p} className="corp-body">
              {p}
            </p>
          ))}
          <p className="corp-muted">
            Source: <a href={s.source.url} target="_blank" rel="noreferrer noopener">{s.source.name}</a>. Summarised by AfriSport Connect.
          </p>
          <p>
            <Link className="button button-green" to="/media/news">
              ← All news
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}
