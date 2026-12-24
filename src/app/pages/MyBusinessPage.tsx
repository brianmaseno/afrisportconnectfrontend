import { useState, type FormEvent } from 'react';
import { api } from '../../lib/api';
import { useApi, useMutation } from '../../lib/useApi';
import { Alert, SelectField, TextField } from '../../components/Field';
import { EmptyState, PageHeader, Panel, Section } from '../ui';

type Post = { id: number; type: string; title: string; status: string; rejection_reason: string | null; ends_at: string | null };
type Biz = { id: number; slug: string; name: string; status: string; rejection_reason: string | null; posts: Post[] };

/** AF-043: business owners publish announcements/offers (reviewed before they show) and appeal rejections. */
export function MyBusinessPage() {
  const mine = useApi<{ data: Biz[] }>('/businesses/mine');
  const list = mine.data?.data ?? [];
  return (
    <>
      <PageHeader title="My business" subtitle="Post announcements and offers. Each post is reviewed before it appears." />
      {mine.loading && <p className="muted">Loading…</p>}
      {!mine.loading && list.length === 0 && <EmptyState title="No business listing yet" body="Submit your business in the directory first." />}
      {list.map((b) => (
        <Section key={b.id} title={`${b.name} — ${b.status}`}>
          {b.status === 'rejected' && <AppealBox type="business" id={b.id} note={b.rejection_reason} />}
          {b.status === 'approved' && <Composer slug={b.slug} onDone={mine.reload} />}
          {b.posts.map((p) => (
            <Panel key={p.id}>
              <strong>{p.title}</strong> <span className="muted">({p.type} · {p.status})</span>
              {p.status === 'rejected' && <AppealBox type="business_post" id={p.id} note={p.rejection_reason} />}
            </Panel>
          ))}
        </Section>
      ))}
    </>
  );
}

function Composer({ slug, onDone }: { slug: string; onDone: () => void }) {
  const [type, setType] = useState('offer');
  const [ok, setOk] = useState(false);
  const save = useMutation(async (form: HTMLFormElement) => {
    const f = new FormData(form);
    const body: Record<string, string> = { type, title: String(f.get('title')), body: String(f.get('body')) };
    const ends = String(f.get('ends_at') ?? '');
    if (ends) body.ends_at = new Date(ends).toISOString();
    await api.post(`/businesses/${slug}/posts`, body);
    setOk(true);
    form.reset();
    onDone();
  });
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOk(false);
    void save.run(e.currentTarget);
  };
  return (
    <Panel>
      {ok && <Alert kind="success">Submitted for review.</Alert>}
      {save.error && <Alert>{save.error}</Alert>}
      <form className="stack" onSubmit={submit}>
        <SelectField label="Type" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="offer">Offer</option>
          <option value="announcement">Announcement</option>
        </SelectField>
        <TextField label="Title" name="title" required maxLength={150} />
        <label className="field">
          <span className="field-label">Details and conditions</span>
          <textarea className="field-input" name="body" rows={4} required maxLength={2000} />
        </label>
        <TextField label={type === 'offer' ? 'Valid until (required)' : 'Show until (optional)'} name="ends_at" type="datetime-local" required={type === 'offer'} />
        <button className="button button-green button-sm" type="submit" disabled={save.pending}>{save.pending ? 'Submitting…' : 'Submit for review'}</button>
      </form>
    </Panel>
  );
}

function AppealBox({ type, id, note }: { type: 'business' | 'business_post'; id: number; note: string | null }) {
  const [ref, setRef] = useState<string | null>(null);
  const send = useMutation(async (form: HTMLFormElement) => {
    const res = await api.post<{ data: { reference: string } }>('/appeals', { type, id, reason: String(new FormData(form).get('reason')) });
    setRef(res.data.reference);
  });
  return (
    <div className="stack">
      <Alert>Rejected: {note ?? 'no reason recorded'}</Alert>
      {ref ? (
        <Alert kind="success">Appeal received ({ref}). A reviewer will look at it; the outcome is not guaranteed.</Alert>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); void send.run(e.currentTarget); }} className="stack">
          {send.error && <Alert>{send.error}</Alert>}
          <TextField label="Why should this be reconsidered?" name="reason" required maxLength={1000} />
          <button className="button button-sm" type="submit" disabled={send.pending}>Appeal</button>
        </form>
      )}
    </div>
  );
}
