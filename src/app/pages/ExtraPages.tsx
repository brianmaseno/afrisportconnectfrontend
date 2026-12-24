import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApi, useMutation } from '../../lib/useApi';
import { ApiError, api, extractList, mediaUrl } from '../../lib/api';
import { goToCheckout, type PaystackInit } from '../../lib/payments';
import { formatDate, formatMoney } from '../../lib/format';
import { Alert } from '../../components/Field';
import { Badge, DataState, PageHeader, Panel, Row, Section, Stat } from '../ui';
import type { EventItem } from '../../lib/types';

/* -------------------------------------------------------------------------- */
/* Event detail — gallery, cover, RSVP                                         */
/* -------------------------------------------------------------------------- */

export function EventPage() {
  const { slug = '' } = useParams();
  const event = useApi<EventItem>(`/events/${slug}`, [slug]);
  const gallery = useApi<unknown>(`/events/${slug}/gallery`, [slug]);

  const [notice, setNotice] = useState<string | null>(null);
  const [confirmedSlug, setConfirmedSlug] = useState<string>();
  const [categoryId, setCategoryId] = useState('');
  useEffect(() => {
    setCategoryId('');
    setNotice(null);
  }, [slug]);
  const photoRef = useRef<HTMLInputElement | null>(null);
  const coverRef = useRef<HTMLInputElement | null>(null);

  const rsvp = useMutation(async () => {
    const result = await api.post<{ ticket?: { id: number }; requires_payment?: boolean; payment?: PaystackInit; status?: string }>(
      `/events/${slug}/rsvp`, { category_id: categoryId ? Number(categoryId) : undefined },
    );
    if (result?.ticket) {
      setConfirmedSlug(slug);
    } else if (result?.status === 'pending') {
      setNotice('Request submitted. The organiser has not confirmed your place yet.');
    } else if (result?.status === 'declined') {
      throw new ApiError('The organiser could not offer you a place.');
    } else if (!result?.requires_payment || !goToCheckout(result.payment)) {
      throw new ApiError('Ticket checkout is unavailable.');
    }
  });

  const uploadPhoto = useMutation(async (file: File) => {
    const form = new FormData();
    form.append('photo', file);
    await api.post(`/events/${slug}/gallery`, form);
    setNotice('Photo added to the gallery.');
    gallery.reload();
  });

  const uploadCover = useMutation(async (file: File) => {
    const form = new FormData();
    form.append('cover', file);
    await api.post(`/events/${slug}/cover`, form);
    setNotice('Cover image updated.');
    event.reload();
  });

  const e = event.data;
  const confirmed = confirmedSlug === slug || (e?.slug === slug && e.rsvp_confirmed);
  const categories = e?.categories ?? [];
  const selectedCategory = categories.find((category) => String(category.id) === categoryId);
  const paid = Number(selectedCategory?.price ?? e?.ticket_price ?? 0) > 0;
  const photos = extractList<{ id: number; url?: string; path?: string; caption?: string }>(
    gallery.data,
  );
  const error = rsvp.error ?? uploadPhoto.error ?? uploadCover.error;

  return (
    <>
      <PageHeader
        title={e?.title ?? 'Event'}
        subtitle={[e?.location, formatDate(e?.starts_at, true)].filter(Boolean).join(' · ')}
        actions={
          <>
            {confirmed ? <Badge tone="green">RSVP confirmed</Badge> : <button
              className="button button-green button-sm"
              type="button"
              disabled={rsvp.pending || event.loading || e?.slug !== slug || e?.sold_out || (categories.length > 0 && !selectedCategory)}
              onClick={() => void rsvp.run()}
            >
              {rsvp.pending ? 'Saving…' : e?.sold_out ? 'Sold out' : paid ? 'Get ticket' : 'RSVP'}
            </button>}
            <Link className="button button-outline button-sm" to="/app/events">
              All events
            </Link>
          </>
        }
      />

      {error && <Alert>{error}</Alert>}
      {confirmed && <Alert kind="success">You are on the list for this event. <Link to="/app/wallet">View your tickets in Wallet</Link></Alert>}
      {notice && <Alert kind="success">{notice}</Alert>}
      {!confirmed && categories.length > 0 && (
        <label className="field">
          <span className="field-label">Ticket category</span>
          <select className="field-select" value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
            <option value="">Select a ticket category</option>
            {categories.filter((category) => category.is_active !== false).map((category) => (
              <option key={category.id} value={category.id} disabled={category.sold_out}>
                {category.name}{category.sold_out ? ' · Sold out' : ''}
              </option>
            ))}
          </select>
        </label>
      )}

      <DataState
        loading={event.loading}
        error={event.error}
        data={e}
        onRetry={event.reload}
        skeletonRows={2}
        empty={{ title: 'Event not found' }}
      >
        {(item) => (
          <>
            {mediaUrl(item.cover) && (
              <img
                className="event-cover"
                style={{ maxHeight: 300, objectFit: 'cover', marginBottom: 22 }}
                src={mediaUrl(item.cover)!}
                alt=""
              />
            )}

            <div className="grid-3" style={{ marginBottom: 24 }}>
              <Stat label="Starts" value={formatDate(item.starts_at, true)} />
              <Stat label="Ends" value={formatDate(item.ends_at, true)} />
              <Stat
                label="Entry"
                value={item.is_free ? 'Free' : formatMoney(item.price)}
              />
            </div>

            <Panel style={{ marginBottom: 24 }}>
              <p style={{ marginTop: 0, fontSize: 15, lineHeight: 1.65 }}>
                {item.description ?? 'No description provided.'}
              </p>
            </Panel>
          </>
        )}
      </DataState>

      <Section
        title="Gallery"
        action={
          <div className="inline">
            <input
              ref={photoRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              hidden
              onChange={(ev) => {
                const f = ev.target.files?.[0];
                if (f) void uploadPhoto.run(f);
              }}
            />
            <input
              ref={coverRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              hidden
              onChange={(ev) => {
                const f = ev.target.files?.[0];
                if (f) void uploadCover.run(f);
              }}
            />
            <button
              className="button button-outline button-sm"
              type="button"
              disabled={uploadPhoto.pending}
              onClick={() => photoRef.current?.click()}
            >
              {uploadPhoto.pending ? 'Uploading…' : 'Add photo'}
            </button>
            <button
              className="button button-outline button-sm"
              type="button"
              disabled={uploadCover.pending}
              onClick={() => coverRef.current?.click()}
            >
              {uploadCover.pending ? 'Uploading…' : 'Set cover'}
            </button>
          </div>
        }
      >
        <DataState
          loading={gallery.loading}
          error={gallery.error}
          data={photos}
          onRetry={gallery.reload}
          empty={{ title: 'No photos yet', body: 'Be the first to add a photo from this event.' }}
        >
          {(items) => (
            <div className="grid-4">
              {items.map((p) => (
                <div key={p.id} className="product-media" style={{ aspectRatio: '4 / 3' }}>
                  {mediaUrl(p.url ?? p.path) && (
                    <img src={mediaUrl(p.url ?? p.path)!} alt={p.caption ?? ''} loading="lazy" />
                  )}
                </div>
              ))}
            </div>
          )}
        </DataState>
      </Section>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Institutions                                                                */
/* -------------------------------------------------------------------------- */

type Institution = {
  id: number;
  slug?: string;
  name?: string;
  type?: string | null;
  description?: string | null;
  logo?: string | null;
  country?: { name?: string } | string | null;
};

export function InstitutionsPage() {
  const institutions = useApi<unknown>('/institutions', [], { per_page: 40 });
  const partners = useApi<unknown>('/opportunities/institutions');

  const list = extractList<Institution>(institutions.data);
  const oppPartners = extractList<Institution>(partners.data);

  return (
    <>
      <PageHeader
        title="Institutions"
        subtitle="Federations, academies, schools and organisations in the ecosystem."
      />

      <DataState
        loading={institutions.loading}
        error={institutions.error}
        data={list}
        onRetry={institutions.reload}
        empty={{ title: 'No institutions listed' }}
      >
        {(items) => (
          <div className="grid-3">
            {items.map((i) => (
              <Panel key={i.id}>
                <div className="inline" style={{ gap: 12, marginBottom: 10 }}>
                  <span className="club-card-crest" style={{ width: 44, height: 44 }}>
                    {mediaUrl(i.logo) ? (
                      <img src={mediaUrl(i.logo)!} alt="" loading="lazy" />
                    ) : (
                      (i.name ?? '??').slice(0, 2).toUpperCase()
                    )}
                  </span>
                  <div>
                    <strong style={{ display: 'block' }}>{i.name}</strong>
                    {i.type && (
                      <span className="muted" style={{ fontSize: 12.5 }}>
                        {i.type}
                      </span>
                    )}
                  </div>
                </div>
                <p className="muted" style={{ margin: 0, fontSize: 13.5 }}>
                  {i.description ?? ''}
                </p>
              </Panel>
            ))}
          </div>
        )}
      </DataState>

      {oppPartners.length > 0 && (
        <Section title="Opportunity partners">
          <Panel className="panel-flush">
            {oppPartners.map((i) => (
              <Row key={i.id} title={i.name ?? 'Institution'} meta={i.type ?? ''} />
            ))}
          </Panel>
        </Section>
      )}
    </>
  );
}
