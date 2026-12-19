import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { extractList, mediaUrl } from '../../lib/api';
import { aviationSportsDay } from '../../lib/community';
import { formatDate, labelOf } from '../../lib/format';
import { media } from '../../lib/media';
import type { FootballMatch } from '../../lib/types';
import { useApi } from '../../lib/useApi';
import { DataState, Panel } from '../ui';
import './MatchesPage.css';

type Competition = { id: number; code: string; slug: string; name: string; current_season?: string };
type MatchTab = 'fixtures' | 'results' | 'live';

const officialCompetitionSites: Partial<Record<string, string>> = {
  KPL: 'https://footballkenya.org/leagues',
  CAFCL: 'https://www.cafonline.com/en/caf-champions-league/schedule-results/',
};

function TeamCrest({ team }: { team: unknown }) {
  const name = labelOf(team);
  const logo = team && typeof team === 'object' && 'logo' in team && typeof team.logo === 'string'
    ? mediaUrl(team.logo)
    : null;
  const [failedLogo, setFailedLogo] = useState<string | null>(null);

  return (
    <span className="match-crest" aria-hidden="true">
      {logo && failedLogo !== logo
        ? <img src={logo} alt="" width="36" height="36" loading="lazy" onError={() => setFailedLogo(logo)} />
        : name.slice(0, 2).toUpperCase() || '–'}
    </span>
  );
}

export function MatchTeams({ match }: { match: FootballMatch }) {
  const home = match.home_team ?? match.home_club;
  const away = match.away_team ?? match.away_club;
  const hasScore = match.home_score != null && match.away_score != null;

  return (
    <div className="match-teams">
      <span className="match-team match-team-home"><span>{labelOf(home) || 'TBC'}</span><TeamCrest team={home} /></span>
      <strong className="match-score">{hasScore ? `${match.home_score}–${match.away_score}` : 'v'}</strong>
      <span className="match-team"><TeamCrest team={away} /><span>{labelOf(away) || 'TBC'}</span></span>
    </div>
  );
}

export function MatchesPage() {
  const [tab, setTab] = useState<MatchTab>('fixtures');
  const [params, setParams] = useSearchParams();
  const code = params.get('competition') ?? '';
  const competitions = useApi<unknown>('/competitions');
  const leagues = extractList<Competition>(competitions.data);
  const matches = useApi<unknown>('/matches', [tab, code], {
    competition: code || undefined,
    verified_only: true,
    upcoming: tab === 'fixtures' ? true : undefined,
    status: tab === 'live' ? 'live' : tab === 'results' ? 'finished' : undefined,
    limit: 24,
  });
  const list = extractList<FootballMatch>(matches.data);
  const selectedLeague = leagues.find((league) => league.code === code);
  const officialSite = officialCompetitionSites[code];
  const standingsLink = selectedLeague
    ? `/app/standings?competition=${encodeURIComponent(selectedLeague.slug)}`
    : '/app/standings';

  return (
    <div className="football-page">
      <header className="match-banner">
        <img src={media.duelAction} alt="" fetchPriority="high" />
        <div>
          <h1>Match Centre</h1>
          <p>Fixtures, scores and league tables.</p>
          <Link className="button button-gold button-sm" to={standingsLink}>League tables <span aria-hidden="true">↗</span></Link>
        </div>
      </header>

      <div className="match-layout">
        <section className="match-main" aria-label="Match schedule">
          <div className="match-toolbar">
            <div className="segmented" role="group" aria-label="Match view">
              {(['fixtures', 'live', 'results'] as const).map((view) => (
                <button key={view} type="button" aria-pressed={tab === view} onClick={() => setTab(view)}>
                  {view === 'fixtures' ? 'Fixtures' : view === 'live' ? 'Live' : 'Results'}
                </button>
              ))}
            </div>
            <select className="field-select match-league" aria-label="Competition" value={code} onChange={(event) => {
              const competition = event.target.value;
              setParams(competition ? { competition } : {});
            }}>
              <option value="">All competitions</option>
              {leagues.map((league) => <option key={league.id} value={league.code}>{league.name}</option>)}
            </select>
          </div>

          <Panel className="panel-flush">
            <DataState loading={matches.loading} error={matches.error} data={list} onRetry={matches.reload}
              empty={{
                title: tab === 'fixtures' ? 'No upcoming fixtures available' : tab === 'live' ? 'No live matches available' : 'No results available',
                body: 'Try another competition or check back after the next update.',
                action: officialSite && <a className="button button-outline button-sm" href={officialSite}>Official schedule</a>,
              }}>
              {(items) => items.map((match) => (
                <Link key={match.id} className="match-row" to={`/app/matches/${match.id}`}>
                  <div className="match-row-meta">
                    <strong>{labelOf(match.competition)}</strong><span>{formatDate(match.kickoff_at, true)}</span>
                  </div>
                  <MatchTeams match={match} />
                  <div className="match-row-meta">
                    <span>{match.venue}</span><span className={match.status === 'live' ? 'match-live' : ''}>{match.status_label}</span>
                  </div>
                </Link>
              ))}
            </DataState>
          </Panel>
          <a className="match-source" href="https://www.football-data.org/">Football data providers include football-data.org</a>
        </section>

        <aside className="match-editorial" aria-labelledby="match-editorial-heading">
          <h2 id="match-editorial-heading">From the touchline</h2>
          <Link className="match-story" to="/events">
            <img src={aviationSportsDay.cover} alt="" loading="lazy" />
            <div><span>Event gallery</span><strong>{aviationSportsDay.title}</strong></div>
          </Link>
          <Link className="match-story" to="/stories">
            <img src={media.matchAction} alt="" loading="lazy" />
            <div><span>Afrisport stories</span><strong>Explore athlete stories</strong></div>
          </Link>
        </aside>
      </div>
    </div>
  );
}

type StandingRow = {
  id: number; position: number; team?: unknown; played: number; won: number; drawn: number;
  lost: number; goal_difference: number; points: number; source_synced_at?: string;
};

export function StandingsPage() {
  const competitions = useApi<unknown>('/competitions');
  const [params, setParams] = useSearchParams();
  const leagues = extractList<Competition>(competitions.data);
  const selected = leagues.find((league) => league.slug === params.get('competition'))
    ?? leagues.find((league) => league.code === 'PL') ?? leagues[0];
  const table = useApi<unknown>(selected ? `/standings/${selected.slug}` : null, [], { verified_only: true });
  const rows = extractList<StandingRow>(table.data);
  const matchCentre = selected ? `/app/matches?competition=${encodeURIComponent(selected.code)}` : '/app/matches';
  const season = selected?.current_season;
  const officialSite = selected && officialCompetitionSites[selected.code];
  const seasonLabel = season && /^\d{4}(?:-\d\d-\d\d)?$/.test(season)
    ? `Season starting ${season.slice(0, 4)}`
    : season;

  return (
    <div className="football-page">
      <header className="match-banner">
        <img src={media.fansCelebrate} alt="" fetchPriority="high" />
        <div>
          <h1>League tables</h1>
          <p>Standings by competition.</p>
          <Link className="button button-gold button-sm" to={matchCentre}>Match Centre <span aria-hidden="true">↗</span></Link>
        </div>
      </header>
      <div className="match-toolbar">
        <div>
          <h2>{selected?.name ?? 'Standings'}</h2>
          {rows.length > 0 && seasonLabel && <p className="match-source">{seasonLabel}</p>}
        </div>
        {leagues.length > 0 && (
          <select className="field-select match-league" aria-label="Competition" value={selected?.slug ?? ''}
            onChange={(event) => setParams({ competition: event.target.value })}>
            {leagues.map((league) => <option key={league.id} value={league.slug}>{league.name}</option>)}
          </select>
        )}
      </div>
      <Panel className="panel-flush">
        <DataState loading={competitions.loading || table.loading} error={competitions.error || table.error}
          data={rows} onRetry={competitions.error ? competitions.reload : table.reload}
          empty={{ title: 'No verified table available', body: 'A table will appear when standings arrive from the data provider.' }}>
          {(standings) => (
            <div className="football-table-scroll">
              <table className="football-table" aria-label={`${selected?.name ?? 'Competition'} standings`}>
                <thead><tr><th scope="col">#</th><th scope="col">Club</th><th scope="col"><abbr title="Played">P</abbr></th>
                  <th scope="col"><abbr title="Won">W</abbr></th><th scope="col"><abbr title="Drawn">D</abbr></th>
                  <th scope="col"><abbr title="Lost">L</abbr></th><th scope="col"><abbr title="Goal difference">GD</abbr></th>
                  <th scope="col"><abbr title="Points">Pts</abbr></th></tr></thead>
                <tbody>{standings.map((row) => (
                  <tr key={row.id}><td>{row.position}</td>
                    <th scope="row"><span><TeamCrest team={row.team} />{labelOf(row.team)}</span></th>
                    <td>{row.played}</td><td>{row.won}</td><td>{row.drawn}</td><td>{row.lost}</td>
                    <td>{row.goal_difference > 0 ? '+' : ''}{row.goal_difference}</td><td><strong>{row.points}</strong></td></tr>
                ))}</tbody>
              </table>
            </div>
          )}
        </DataState>
      </Panel>
      {rows[0]?.source_synced_at && <p className="match-source">Last imported {formatDate(rows[0].source_synced_at, true)}</p>}
      {officialSite && <p><a className="match-source" href={officialSite}>Official competition coverage</a></p>}
    </div>
  );
}
