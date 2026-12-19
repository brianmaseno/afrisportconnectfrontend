import { useMemo, useState, type FormEvent } from 'react';
import { Alert, SelectField, TextField } from '../../components/Field';
import { api } from '../../lib/api';
import { formatDate } from '../../lib/format';
import { useApi, useMutation } from '../../lib/useApi';
import { Badge, Panel, Section } from '../ui';
import './FantasyGameweek.css';

const quotas = { GK: 2, DEF: 5, MID: 5, FWD: 3 };
type Position = keyof typeof quotas;
type Player = { id: number; name: string; position: Position; team_id: number; team_name: string; price: number };
type Pick = Player & { starter: boolean; captain: boolean; vice: boolean };
type Entry = { name: string; players: Pick[]; cost: number };
type RoundData = {
  round: { season: string; gameweek: number; deadline: string } | null;
  budget: number;
  players: Player[];
  entry: Entry | null;
  previous: { name: string; gameweek: number; players: Pick[]; points: number; scored_matches: number; finished_matches: number } | null;
  leaderboard: { id: number; name: string; points: number }[];
};

const positions: Position[] = ['GK', 'DEF', 'MID', 'FWD'];
const price = (credits: number) => (credits / 10).toFixed(1) + 'm';

export function FantasyGameweek() {
  const game = useApi<RoundData>('/fantasy/gameweek');
  if (game.loading) return <p role="status">Loading the gameweek and player pool…</p>;
  if (game.error || !game.data) {
    return <Alert>{game.error ?? 'Fantasy is temporarily unavailable.'} <button type="button" onClick={game.reload}>Retry</button></Alert>;
  }

  const data = game.data;
  return (
    <>
      {data.round && data.players.length ? (
        <SquadBuilder key={data.round.season + '-' + data.round.gameweek} data={data} round={data.round} />
      ) : (
        <Alert kind="info">
          {data.round ? 'The Premier League player pool is temporarily unavailable.' : 'No Premier League gameweek is open for entries.'}
          {' '}<button type="button" onClick={game.reload}>Check again</button>
        </Alert>
      )}
      {data.previous && (
        <Section title={'Gameweek ' + data.previous.gameweek + ' results'}
          action={<button type="button" className="button button-outline button-sm" onClick={game.reload}>Refresh scores</button>}>
          <Panel>
            <p><strong>{data.previous.name}</strong> · {data.previous.scored_matches ? data.previous.points + ' points' : 'Scoring pending'}</p>
            <p className="muted">{data.previous.scored_matches} of {data.previous.finished_matches} finished matches have player-level data.</p>
            {data.previous.scored_matches > 0 && data.leaderboard.length > 0 && (
              <ol className="fantasy-leaderboard" aria-label="Gameweek leaders">
                {data.leaderboard.map((entry) => <li key={entry.id}><span>{entry.name}</span><strong>{entry.points} pts</strong></li>)}
              </ol>
            )}
          </Panel>
        </Section>
      )}
    </>
  );
}

function SquadBuilder({ data, round }: { data: RoundData; round: NonNullable<RoundData['round']> }) {
  const pool = useMemo(() => new Map(data.players.map((player) => [player.id, player])), [data.players]);
  const initial = (data.entry?.players ?? data.previous?.players ?? []).filter((player) => pool.has(player.id));
  const [name, setName] = useState(data.entry?.name ?? data.previous?.name ?? '');
  const [picks, setPicks] = useState(initial.map((player) => player.id));
  const [starters, setStarters] = useState(initial.filter((player) => player.starter).map((player) => player.id));
  const [captain, setCaptain] = useState(initial.find((player) => player.captain)?.id ?? 0);
  const [vice, setVice] = useState(initial.find((player) => player.vice)?.id ?? 0);
  const [search, setSearch] = useState('');
  const [position, setPosition] = useState('');
  const [saved, setSaved] = useState(Boolean(data.entry));
  const selected = picks.flatMap((id) => pool.get(id) ?? []);
  const starting = selected.filter((player) => starters.includes(player.id));
  const remaining = data.budget - selected.reduce((total, player) => total + player.price, 0);
  const filtered = data.players.filter((player) => (!position || player.position === position)
    && (player.name + ' ' + player.team_name).toLowerCase().includes(search.toLowerCase().trim()));
  const count = (list: Player[], role: Position) => list.filter((player) => player.position === role).length;
  const squadReady = positions.every((role) => count(selected, role) === quotas[role]) && remaining >= 0
    && selected.every((player) => selected.filter((pick) => pick.team_id === player.team_id).length <= 3);
  const lineupReady = starting.length === 11 && count(starting, 'GK') === 1 && count(starting, 'DEF') >= 3
    && count(starting, 'MID') >= 2 && count(starting, 'FWD') >= 1;
  const ready = squadReady && lineupReady && captain > 0 && vice > 0 && captain !== vice && name.trim();

  const save = useMutation(async () => {
    await api.put('/fantasy/gameweek', {
      season: round.season, gameweek: round.gameweek, name: name.trim(), picks, starters, captain, vice,
    });
    setSaved(true);
  });

  function unstart(id: number) {
    setStarters((current) => current.filter((value) => value !== id));
    if (captain === id) setCaptain(0);
    if (vice === id) setVice(0);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (ready && !save.pending) void save.run();
  }

  return (
    <Section title={'Premier League · Gameweek ' + round.gameweek}>
      <p className="muted">Deadline {formatDate(round.deadline, true)}. Pick 15 players, start 11 and select a captain and vice-captain. Use up to three players per club.</p>
      {save.error && <Alert>{save.error}</Alert>}
      {saved && <Alert kind="success">Your gameweek squad is saved.</Alert>}
      <form onSubmit={submit}>
        <fieldset className="fantasy-builder" disabled={save.pending} onChange={() => setSaved(false)}>
          <Panel className="fantasy-pool">
            <h3>Player pool</h3>
            <TextField label="Search players or clubs" type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
            <SelectField label="Position" value={position} onChange={(event) => setPosition(event.target.value)}>
              <option value="">All positions</option>
              {positions.map((role) => <option key={role}>{role}</option>)}
            </SelectField>
            <ul className="fantasy-player-list" aria-label="Available players">
              {filtered.map((player) => {
                const picked = picks.includes(player.id);
                const full = picks.length >= 15 || count(selected, player.position) >= quotas[player.position]
                  || selected.filter((pick) => pick.team_id === player.team_id).length >= 3 || player.price > remaining;
                return (
                  <li key={player.id}>
                    <span><strong>{player.name}</strong><small>{player.team_name} · {player.position} · {price(player.price)}</small></span>
                    <button className="button button-outline button-sm" type="button"
                      aria-label={(picked ? 'Remove ' : 'Add ') + player.name} disabled={!picked && full}
                      onClick={() => {
                        setSaved(false);
                        if (picked) {
                          setPicks(picks.filter((id) => id !== player.id));
                          unstart(player.id);
                        } else {
                          setPicks([...picks, player.id]);
                        }
                      }}>{picked ? 'Remove' : 'Add'}</button>
                  </li>
                );
              })}
            </ul>
            {filtered.length === 0 && <p>No players match your search.</p>}
          </Panel>
          <Panel>
            <h3>My squad</h3>
            <TextField label="Squad name" required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} />
            <div className="inline" aria-live="polite">
              <Badge tone="green">{picks.length}/15 selected</Badge>
              <Badge tone="gold">{price(remaining)} left</Badge>
              <Badge>{starting.length}/11 starters</Badge>
            </div>
            <p className="muted">{positions.map((role) => role + ' ' + count(selected, role) + '/' + quotas[role]).join(' · ')}</p>
            <ul className="fantasy-player-list fantasy-picked" aria-label="Selected players">
              {positions.flatMap((role) => selected.filter((player) => player.position === role).map((player) => {
                const active = starters.includes(player.id);
                return (
                  <li key={player.id}>
                    <span><strong>{player.name}</strong><small>{player.position} · {player.team_name}</small></span>
                    <label className="field-check">
                      <input type="checkbox" checked={active} disabled={!active && (starters.length >= 11 || (role === 'GK' && count(starting, 'GK') === 1))}
                        onChange={() => active ? unstart(player.id) : setStarters([...starters, player.id])} aria-label={'Start ' + player.name} />
                      Start
                    </label>
                  </li>
                );
              }))}
            </ul>
            <div className="grid-2">
              <SelectField label="Captain" value={captain} onChange={(event) => setCaptain(Number(event.target.value))}>
                <option value={0}>Choose a starter</option>
                {starting.map((player) => <option key={player.id} value={player.id} disabled={vice === player.id}>{player.name}</option>)}
              </SelectField>
              <SelectField label="Vice-captain" value={vice} onChange={(event) => setVice(Number(event.target.value))}>
                <option value={0}>Choose a starter</option>
                {starting.map((player) => <option key={player.id} value={player.id} disabled={captain === player.id}>{player.name}</option>)}
              </SelectField>
            </div>
            <p className="muted">Start one goalkeeper, at least three defenders, two midfielders and one forward. The captain earns double points, with the vice-captain stepping in if the captain doesn’t play.</p>
            <button className="button button-green" type="submit" disabled={!ready || save.pending}>{save.pending ? 'Saving…' : 'Save gameweek squad'}</button>
          </Panel>
        </fieldset>
      </form>
    </Section>
  );
}
