import { extractList } from '../lib/api';
import { useApi } from '../lib/useApi';

type Item = { id: string; title: string; excerpt?: string | null; image?: string; url?: string | null; source?: string };

/** Public headlines from GET /news (cached upstream). Shows an honest empty state if none. */
export function NewsList({ limit = 6 }: { limit?: number }) {
  const { data, loading } = useApi<unknown>('/news', [], { limit });
  const items = extractList<Item>(data).slice(0, limit);

  if (loading) return <p className="corp-muted">Loading news…</p>;
  if (!items.length) return <p className="corp-muted">New stories will appear here soon.</p>;

  return (
    <ul className="corp-news">
      {items.map((n) => (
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
