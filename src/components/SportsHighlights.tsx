import { useApi } from '../lib/useApi';

type Highlight = {
  id: string;
  publisher: string;
  title: string;
  published_at: string;
  thumbnail: string;
  url: string;
};

const channels = [
  { name: 'CAF TV', url: 'https://www.youtube.com/@CAF_TV/videos' },
  { name: 'Premier League', url: 'https://www.premierleague.com/en/video' },
];

const publishedDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });

export function SportsHighlights() {
  const { data, loading } = useApi<Highlight[]>('/sports-highlights');
  const clips = data ?? [];
  const featured = clips.find((video) => video.publisher === 'CAF TV' && /match highlights/i.test(video.title));
  const ordered = featured ? [featured, ...clips.filter((video) => video.id !== featured.id)] : clips;
  const videos = ordered.slice(0, 5);

  return (
    <section id="highlights" className="sports-highlights" aria-labelledby="sports-highlights-title">
      <div className="shell">
        <header className="highlights-heading">
          <h2 id="sports-highlights-title">Latest highlights</h2>
          <div className="highlights-publishers">
            {channels.map(({ name, url }) => (
              <a key={name} href={url} target="_blank" rel="noreferrer">{name} <span aria-hidden="true">↗</span></a>
            ))}
          </div>
        </header>
        {videos.length > 0 ? (
          <div className="highlights-grid">
            {videos.map((video) => (
              <a className="highlight-card" key={video.id} href={video.url} target="_blank" rel="noreferrer">
                <div className="highlight-image">
                  <img src={video.thumbnail} alt="" loading="lazy" decoding="async" />
                  <span className="highlight-play" aria-hidden="true">▶</span>
                </div>
                <div className="highlight-card-copy">
                  <p>{video.publisher} <span>·</span> <time dateTime={video.published_at}>{publishedDate.format(new Date(video.published_at))}</time></p>
                  <h3>{video.title}</h3>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p className="highlights-status" role="status">
            {loading ? 'Loading highlights…' : 'No recent clips available here. Browse the official channels above.'}
          </p>
        )}
      </div>
    </section>
  );
}
