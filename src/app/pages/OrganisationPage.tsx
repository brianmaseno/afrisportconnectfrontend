import { useState, type FormEvent } from 'react';
import { api } from '../../lib/api';
import { useApi, useMutation } from '../../lib/useApi';
import { Alert, SelectField, TextField } from '../../components/Field';
import { EmptyState, PageHeader, Panel, Section } from '../ui';

type Club = {
  slug: string;
  name: string;
  description: string | null;
  profile: Record<string, string | Record<string, string>>;
  latest_request: { status: string; rejection_reason: string | null } | null;
};

const str = (v: unknown) => (typeof v === 'string' ? v : '');

/** CLUB-002: organisation admins submit profile updates; they go live after approval. */
export function OrganisationPage() {
  const clubs = useApi<{ data?: Club[] } | Club[]>('/my/clubs');
  const list = (Array.isArray(clubs.data) ? clubs.data : clubs.data?.data) ?? [];

  return (
    <>
      <PageHeader title="Organisation profile" subtitle="Keep your club's public profile up to date. Changes are reviewed before they go live." />
      {clubs.loading && <p className="muted">Loading…</p>}
      {!clubs.loading && list.length === 0 && (
        <EmptyState title="No organisation yet" body="Register your club or academy below, or ask its administrator to invite you." />
      )}
      {!clubs.loading && list.length === 0 && <RegisterOrganisation />}
      {list.length > 0 && <EventRegistrationsSection />}
      {list.map((c) => (
        <div key={c.slug}>
        <Section title={c.name}>
          <ClubForm club={c} onSaved={clubs.reload} />
        </Section>
        <OpportunitySection club={c} />
        </div>
      ))}
    </>
  );
}

function ClubForm({ club, onSaved }: { club: Club; onSaved: () => void }) {
  const [sent, setSent] = useState(false);
  const save = useMutation(async (form: HTMLFormElement) => {
    const f = new FormData(form);
    const body: Record<string, unknown> = {};
    for (const k of ['description', 'sport', 'address', 'contact_email', 'contact_phone', 'website']) {
      body[k] = String(f.get(k) ?? '').trim();
    }
    // Empty optional fields must not be sent as '' where the API expects a value.
    if (!body.description) delete body.description;
    if (!body.sport) delete body.sport;
    await api.post(`/clubs/${club.slug}/profile-requests`, body);
    setSent(true);
    onSaved();
  });
  const p = club.profile;
  const status = club.latest_request;
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(false);
    void save.run(e.currentTarget);
  };

  return (
    <Panel>
      {status?.status === 'pending' && <Alert>Your last update is awaiting review.</Alert>}
      {status?.status === 'rejected' && <Alert>Last update rejected: {status.rejection_reason}</Alert>}
      {sent && <Alert kind="success">Submitted for review.</Alert>}
      {save.error && <Alert>{save.error}</Alert>}
      <form className="stack" onSubmit={submit}>
        <label className="field">
          <span className="field-label">Description</span>
          <textarea className="field-input" name="description" rows={4} maxLength={3000} defaultValue={club.description ?? ''} />
        </label>
        <TextField label="Sport / category" name="sport" defaultValue={str(p.sport)} />
        <TextField label="Address / location" name="address" defaultValue={str(p.address)} />
        <TextField label="Contact email" name="contact_email" type="email" defaultValue={str(p.contact_email)} />
        <TextField label="Contact phone" name="contact_phone" defaultValue={str(p.contact_phone)} />
        <TextField label="Website" name="website" type="url" placeholder="https://" defaultValue={str(p.website)} hint="Secure (https) links only." />
        <button className="button button-green button-sm" type="submit" disabled={save.pending}>
          {save.pending ? 'Submitting…' : 'Submit for review'}
        </button>
      </form>
    </Panel>
  );
}

type Mine = { id: number; title: string; review_status: string; rejection_reason: string | null; is_active: boolean; slug: string };

/** AF-062/064: submit an opportunity for review, see its status, close a live one. */
function OpportunitySection({ club }: { club: Club }) {
  const mine = useApi<{ data: Mine[] }>('/my/opportunities');
  const [ok, setOk] = useState(false);
  const save = useMutation(async (form: HTMLFormElement) => {
    const f = new FormData(form);
    const body: Record<string, string> = {};
    for (const k of ['title', 'type', 'description', 'requirements', 'deadline', 'apply_url']) {
      const v = String(f.get(k) ?? '').trim();
      if (v) body[k] = v;
    }
    await api.post(`/clubs/${club.slug}/opportunities`, body);
    setOk(true);
    form.reset();
    mine.reload();
  });
  const close = useMutation(async (slug: string) => {
    await api.post(`/opportunities/${slug}/close`, {});
    mine.reload();
  });
  return (
    <Section title={`Opportunities — ${club.name}`}>
      <Panel>
        {ok && <Alert kind="success">Submitted. It goes live after review.</Alert>}
        {save.error && <Alert>{save.error}</Alert>}
        <form className="stack" onSubmit={(e) => { e.preventDefault(); setOk(false); void save.run(e.currentTarget); }}>
          <TextField label="Title" name="title" required maxLength={150} />
          <SelectField label="Type" name="type" defaultValue="trial">
            {['trial', 'academy', 'volunteer', 'job', 'internship', 'scholarship', 'program', 'grant', 'course'].map((t) => <option key={t} value={t}>{t}</option>)}
          </SelectField>
          <label className="field">
            <span className="field-label">Description and eligibility</span>
            <textarea className="field-input" name="description" rows={4} required maxLength={5000} />
          </label>
          <TextField label="Application deadline" name="deadline" type="date" required />
          <TextField label="Application link (optional)" name="apply_url" type="url" placeholder="https://" hint="External links are labelled as external. Without one, people apply in the app." />
          <button className="button button-green button-sm" type="submit" disabled={save.pending}>Submit for review</button>
        </form>
      </Panel>
      {(mine.data?.data ?? []).map((o) => (
        <Panel key={o.id}>
          <strong>{o.title}</strong> <span className="muted">({o.review_status}{o.is_active ? ', live' : ''})</span>
          {o.rejection_reason && <Alert>Rejected: {o.rejection_reason}</Alert>}
          {o.is_active && <><button className="button button-sm" onClick={() => void close.run(o.slug)}>Close listing</button> <Applicants slug={o.slug} /></>}
        </Panel>
      ))}
    </Section>
  );
}

type CreationRequest = { id: number; name: string; status: string; reference: string; rejection_reason: string | null };

/** AF-020: ask to register an organisation. An admin verifies the authority statement before it exists. */
function RegisterOrganisation() {
  const mine = useApi<{ data: CreationRequest[] }>('/my/club-creation-requests');
  const [ref, setRef] = useState<string | null>(null);
  const save = useMutation(async (form: HTMLFormElement) => {
    const f = new FormData(form);
    const body: Record<string, string> = {};
    for (const k of ['name', 'sport', 'city', 'authority_statement', 'evidence_url', 'contact_phone']) {
      const v = String(f.get(k) ?? '').trim();
      if (v) body[k] = v;
    }
    const res = await api.post<{ reference: string }>('/club-creation-requests', body);
    setRef(res.reference);
    mine.reload();
  });
  const pending = (mine.data?.data ?? []).some((r) => r.status === 'pending');
  return (
    <Section title="Register your organisation">
      {(mine.data?.data ?? []).map((r) => (
        <Panel key={r.id}>
          <strong>{r.name}</strong> <span className="muted">({r.reference} · {r.status})</span>
          {r.rejection_reason && <Alert>Not approved: {r.rejection_reason}</Alert>}
        </Panel>
      ))}
      {ref && <Alert kind="success">Request {ref} received. We verify every organisation before it is created.</Alert>}
      {!pending && (
        <Panel>
          {save.error && <Alert>{save.error}</Alert>}
          <form className="stack" onSubmit={(e) => { e.preventDefault(); setRef(null); void save.run(e.currentTarget); }}>
            <TextField label="Organisation name" name="name" required maxLength={150} />
            <TextField label="Sport" name="sport" required maxLength={80} />
            <TextField label="City" name="city" maxLength={120} />
            <label className="field">
              <span className="field-label">Your role and why you may act for it</span>
              <textarea className="field-input" name="authority_statement" rows={3} required minLength={20} maxLength={2000} />
            </label>
            <TextField label="Public page that names you (optional)" name="evidence_url" type="url" placeholder="https://" hint="Federation listing, club website or social page. Secure (https) links only." />
            <TextField label="Contact phone (optional)" name="contact_phone" maxLength={30} />
            <button className="button button-green button-sm" type="submit" disabled={save.pending}>Submit for verification</button>
          </form>
        </Panel>
      )}
    </Section>
  );
}

type MyEvent = { id: number; title: string; slug: string; requires_confirmation: boolean; pending_count: number };
type Reg = { id: number; reference: string; name: string | null; status: string };

/** AF-061: organisers confirm or decline registrations for events that need confirmation. */
function EventRegistrationsSection() {
  const events = useApi<{ data: MyEvent[] }>('/my/events');
  const list = (events.data?.data ?? []).filter((e) => e.requires_confirmation);
  if (list.length === 0) return null;
  return (
    <Section title="Event registrations">
      {list.map((e) => <EventRegistrations key={e.id} event={e} onChanged={events.reload} />)}
    </Section>
  );
}

function EventRegistrations({ event, onChanged }: { event: MyEvent; onChanged: () => void }) {
  const [open, setOpen] = useState(false);
  const regs = useApi<{ data: Reg[] }>(open ? `/events/${event.slug}/registrations` : null);
  const decide = useMutation(async (id: number, action: 'confirm' | 'decline') => {
    await api.post(`/event-registrations/${id}/decide`, { action });
    regs.reload();
    onChanged();
  });
  return (
    <Panel>
      <strong>{event.title}</strong> <span className="muted">({event.pending_count} waiting)</span>{' '}
      <button className="button button-sm" onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Review'}</button>
      {decide.error && <Alert>{decide.error}</Alert>}
      {open && (regs.data?.data ?? []).map((r) => (
        <div key={r.id} className="inline" style={{ marginTop: 8 }}>
          <span>{r.name} <span className="muted">({r.reference} · {r.status})</span></span>
          {r.status === 'pending' && (
            <>
              <button className="button button-green button-sm" onClick={() => void decide.run(r.id, 'confirm')}>Confirm</button>
              <button className="button button-sm" onClick={() => void decide.run(r.id, 'decline')}>Decline</button>
            </>
          )}
        </div>
      ))}
    </Panel>
  );
}

type Applicant = { id: number; reference: string; name: string | null; status: string };

/** AF-064: applicants for a live opportunity; organisers shortlist, accept or decline. */
function Applicants({ slug }: { slug: string }) {
  const [open, setOpen] = useState(false);
  const apps = useApi<{ data: Applicant[] }>(open ? `/opportunities/${slug}/applications` : null);
  const set = useMutation(async (id: number, status: string) => {
    await api.post(`/opportunity-applications/${id}/status`, { status });
    apps.reload();
  });
  return (
    <div>
      <button className="button button-sm" onClick={() => setOpen(!open)}>{open ? 'Hide applicants' : 'Applicants'}</button>
      {set.error && <Alert>{set.error}</Alert>}
      {open && (apps.data?.data ?? []).length === 0 && !apps.loading && <p className="muted">No applicants yet.</p>}
      {open && (apps.data?.data ?? []).map((a) => (
        <div key={a.id} className="inline" style={{ marginTop: 6 }}>
          <span>{a.name} <span className="muted">({a.reference} · {a.status})</span></span>
          {['shortlisted', 'accepted', 'declined'].filter((s) => s !== a.status).map((s) => (
            <button key={s} className="button button-sm" onClick={() => void set.run(a.id, s)}>{s}</button>
          ))}
        </div>
      ))}
    </div>
  );
}
