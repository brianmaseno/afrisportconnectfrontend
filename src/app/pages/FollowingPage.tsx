import { Link } from 'react-router-dom';
import { api, extractList, mediaUrl } from '../../lib/api';
import { useApi, useMutation } from '../../lib/useApi';
import { EmptyState, PageHeader, Panel, Section } from '../ui';

type FollowedClub = { id: number; name: string; slug: string; logo?: string | null };
type Update = {
  id: number;
  title: string;
  excerpt?: string | null;
  category?: string | null;
  image?: string | null;
  image_alt?: string | null;
  published_at?: string | null;
  club?: { name: string; slug: string } | null;
};

/** SCR-019 + SCR-020: clubs you follow, and their latest approved updates. */
export function FollowingPage() {
  const clubs = useApi<unknown>('/my/follows');
  const updates = useApi<unknown>('/my/follows/updates');
  const followed = extractList<FollowedClub>(clubs.data);
  const feed = extractList<Update>(updates.data);

  const unfollow = useMutation(async (slug: string) => {
    await api.delete(`/clubs/${slug}/follow`);
    clubs.reload();
    updates.reload();
  });

  return (
    <>
      <PageHeader title="Following" subtitle="Clubs you follow and their latest updates." />

      <Section title="Clubs">
        {!clubs.loading && followed.length === 0 ? (
          <EmptyState
            title="You are not following any clubs yet"
            body="Follow a club to get its news here and as alerts."
            action={<Link className="button button-green button-sm" to="/app/clubs">Browse clubs</Link>}
          />
        ) : (
          <Panel>
            <ul className="stack" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {followed.map((c) => (
                <li key={c.id} className="inline" style={{ justifyContent: 'space-between' }}>
                  <Link to={`/app/clubs/${c.slug}`}>{c.name}</Link>
                  <button type="button" className="button button-outline button-sm" disabled={unfollow.pending} onClick={() => void unfollow.run(c.slug)}>
                    Unfollow
                  </button>
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </Section>

      <Section title="Latest updates">
        {!updates.loading && feed.length === 0 ? (
          <p className="muted">No updates yet. New club news will appear here.</p>
        ) : (
          <div className="stack">
            {feed.map((u) => (
              <Panel key={u.id}>
                <div className="inline" style={{ gap: 14, alignItems: 'flex-start' }}>
                  {mediaUrl(u.image) && <img src={mediaUrl(u.image)!} alt={u.image_alt ?? ''} width={96} height={64} loading="lazy" style={{ objectFit: 'cover', borderRadius: 8 }} />}
                  <div>
                    <small className="muted">{[u.club?.name, u.category].filter(Boolean).join(' · ')}</small>
                    <h3 style={{ margin: '2px 0' }}>{u.title}</h3>
                    {u.excerpt && <p style={{ margin: 0 }}>{u.excerpt}</p>}
                  </div>
                </div>
              </Panel>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
