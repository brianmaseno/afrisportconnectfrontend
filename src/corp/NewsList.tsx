import { Link } from 'react-router-dom';
import { extractList } from '../lib/api';
import { useApi } from '../lib/useApi';
import { stories } from './news';

type Item = { id: string; title: string; excerpt?: string | null; image?: string; url?: string | null; source?: string };

/** Featured AfriSport Connect stories first, then public headlines from GET /news when available. */
export function NewsList({ limit = 6 }: { limit?: number }) {
  const { data } = useApi<unknown>('/news', [], { limit });
  const feed = extractList<Item>(data);
  const featured = stories.slice(0, limit);
  const rest = feed.slice(0, Math.max(0, limit - featured.length));

  return (
    <ul className="corp-news">
      {featured.map((s) => (
        <li key={s.slug}>
          <Link to={`/media/news/${s.slug}`}>
            <img src={s.image} alt={s.imageAlt} loading="lazy" />
            <strong>{s.title}</strong>
            <small>
              {s.category} · {new Date(s.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
            </small>
          </Link>
        </li>
      ))}
      {rest.map((n) => (
        <li key={n.id}>
          <a href={n.url ?? '#'} target="_blank" rel="noreferrer noopener">
            {n.image && <img src={n.image} alt="" loading="lazy" />}
            <strong>{n.title}</strong>
            {n.source && <small>{n.source}</small>}
          </a>
        </li>
      ))}
    </ul>
  );
}
