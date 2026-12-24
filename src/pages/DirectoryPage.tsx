import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Alert, TextField } from '../components/Field';
import { api } from '../lib/api';
import { useAuth } from '../lib/auth';
import { useApi, useMutation } from '../lib/useApi';
import { useI18n } from '../lib/i18n';
import { BusinessEnquiry, ReportButton } from './BusinessEnquiry';
import './DirectoryPage.css';

type Listing = {
  id: number;
  name: string;
  slug: string;
  category: string | null;
  description: string | null;
  phone: string | null;
  website: string | null;
  social_links: Record<string, string> | null;
  address: string | null;
  city?: { name: string } | null;
  country?: { name: string } | null;
};
type DirectoryResponse = { data: { data: Listing[] }; categories: string[] };

/** MKT-006: count the outbound click. Sends no user data; fire-and-forget. */
function track(slug: string, target: string) {
  void api.post(`/businesses/${slug}/click`, { target, campaign: 'directory' }, { anonymous: true }).catch(() => undefined);
}

const NETWORKS = ['facebook', 'instagram', 'x', 'youtube', 'tiktok', 'linkedin', 'whatsapp'] as const;

/** MKT-001..004: public business directory with search/filter and a submit-for-review form. */
export function DirectoryPage() {
  const { user } = useAuth();
  const { t } = useI18n();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const res = useApi<DirectoryResponse>('/businesses', [q, category], { q: q || undefined, category: category || undefined });
  const listings = res.data?.data?.data ?? [];

  return (
    <>
      <PageHero
        eyebrow={t('directory.title')}
        title="Local businesses that back the beautiful game."
        copy="Find approved businesses and service providers near your club, or submit your own listing for review."
        image="/images/match-action.jpg"
        imagePosition="28%"
      />
      <section className="directory">
        <div className="shell">
          <form className="directory-filters" role="search" onSubmit={(e) => e.preventDefault()}>
            <TextField label={t('directory.search')} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, service or area" />
            <label className="field">
              <span className="field-label">{t('directory.category')}</span>
              <select className="field-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">{t('directory.allCategories')}</option>
                {res.data?.categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </form>

          {res.error && <Alert>{res.error}</Alert>}
          {res.loading && <p className="muted">Loading listings…</p>}
          {!res.loading && !res.error && listings.length === 0 && <p className="muted">No approved listings match yet.</p>}

          <ul className="directory-grid">
            {listings.map((b, i) => (
              <Reveal as="li" key={b.id} delay={i * 40} className="directory-card">
                <span className="tag">{b.category ?? 'Business'}</span>
                <h3>{b.name}</h3>
                <p>{b.description}</p>
                <p className="muted">{[b.address, b.city?.name, b.country?.name].filter(Boolean).join(', ')}</p>
                <p className="directory-links">
                  {b.phone && <a href={`tel:${b.phone}`} onClick={() => track(b.slug, 'phone')}>{b.phone}</a>}
                  {b.website && (
                    <a href={b.website} target="_blank" rel="noopener noreferrer nofollow" title={`Opens ${new URL(b.website).hostname} in a new tab. You are leaving Afrisport Connect.`} onClick={() => track(b.slug, 'website')}>
                      Website
                    </a>
                  )}
                  {Object.entries(b.social_links ?? {}).map(([net, url]) => (
                    <a key={net} href={url} target="_blank" rel="noopener noreferrer nofollow" onClick={() => track(b.slug, net)}>
                      {net}
                    </a>
                  ))}
                </p>
                <BusinessEnquiry slug={b.slug} name={b.name} />
                <ReportButton type="business" id={b.id} />
              </Reveal>
            ))}
          </ul>

          <div className="directory-submit">
            <h2 className="display">{t('directory.listYourBusiness')}</h2>
            {user ? (
              <SubmitForm />
            ) : (
              <p>
                <Link to="/login">Sign in</Link> or <Link to="/signup">create an account</Link> to submit a listing. Every listing is reviewed before it goes live.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function SubmitForm() {
  const { t } = useI18n();
  const [done, setDone] = useState(false);
  const submit = useMutation(async (form: HTMLFormElement) => {
    const f = new FormData(form);
    const body: Record<string, unknown> = {};
    for (const key of ['name', 'category', 'description', 'phone', 'email', 'website', 'address']) {
      const v = String(f.get(key) ?? '').trim();
      if (v) body[key] = v;
    }
    const social: Record<string, string> = {};
    for (const n of NETWORKS) {
      const v = String(f.get(`social_${n}`) ?? '').trim();
      if (v) social[n] = v;
    }
    if (Object.keys(social).length) body.social_links = social;
    await api.post('/businesses', body);
    form.reset();
    setDone(true);
  });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(false);
    void submit.run(e.currentTarget);
  };

  return (
    <form className="directory-form" onSubmit={onSubmit}>
      {done && <Alert kind="success">Thanks. Your listing is with our team for review.</Alert>}
      {submit.error && <Alert>{submit.error}</Alert>}
      <TextField label="Business name" name="name" required maxLength={150} />
      <TextField label="Category" name="category" required maxLength={80} placeholder="e.g. Hospitality, Kit & equipment" />
      <label className="field">
        <span className="field-label">Description</span>
        <textarea className="field-input" name="description" required maxLength={2000} rows={4} />
      </label>
      <TextField label="Phone" name="phone" type="tel" />
      <TextField label="Email" name="email" type="email" />
      <TextField label="Address / service area" name="address" />
      <TextField label="Website" name="website" type="url" placeholder="https://" hint="Secure (https) links only." />
      {NETWORKS.map((n) => (
        <TextField key={n} label={`${n[0].toUpperCase()}${n.slice(1)} link`} name={`social_${n}`} type="url" placeholder="https://" />
      ))}
      <button className="button button-green" type="submit" disabled={submit.pending}>
        {submit.pending ? '…' : t('directory.submit')}
      </button>
    </form>
  );
}
