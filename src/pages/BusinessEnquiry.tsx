import { useState, type FormEvent } from 'react';
import { api } from '../lib/api';
import { useAuth } from '../lib/auth';
import { useMutation } from '../lib/useApi';
import { Alert, TextField } from '../components/Field';

/** SCR-027: enquiry form with a visible privacy notice and explicit consent. */
export function BusinessEnquiry({ slug, name }: { slug: string; name: string }) {
  const [sent, setSent] = useState(false);
  const send = useMutation(async (form: HTMLFormElement) => {
    const f = new FormData(form);
    await api.post(`/businesses/${slug}/enquiries`, {
      name: String(f.get('name') ?? '').trim(),
      email: String(f.get('email') ?? '').trim() || null,
      phone: String(f.get('phone') ?? '').trim() || null,
      message: String(f.get('message') ?? '').trim(),
      consent: f.get('consent') === 'on',
    });
    form.reset();
    setSent(true);
  });
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(false);
    void send.run(e.currentTarget);
  };

  return (
    <details className="directory-enquiry">
      <summary>Send an enquiry</summary>
      {sent ? (
        <Alert kind="success">Your enquiry has been sent to {name}.</Alert>
      ) : (
        <form className="directory-form" onSubmit={onSubmit}>
          {send.error && <Alert>{send.error}</Alert>}
          <TextField label="Your name" name="name" required maxLength={120} />
          <TextField label="Email" name="email" type="email" hint="Email or phone, so they can reply." />
          <TextField label="Phone" name="phone" type="tel" />
          <label className="field">
            <span className="field-label">Message</span>
            <textarea className="field-input" name="message" required maxLength={2000} rows={3} />
          </label>
          <label className="field-check">
            <input type="checkbox" name="consent" required />
            <span>I agree that Afrisport Connect shares these details with {name} so they can reply. See our privacy policy.</span>
          </label>
          <button className="button button-green button-sm" type="submit" disabled={send.pending}>
            {send.pending ? 'Sending…' : 'Send enquiry'}
          </button>
        </form>
      )}
    </details>
  );
}

/** Journey "Report content": needs an account so reports can be followed up. */
export function ReportButton({ type, id }: { type: 'business' | 'post' | 'news'; id: number }) {
  const { user } = useAuth();
  const [ref, setRef] = useState<string | null>(null);
  const report = useMutation(async () => {
    const reason = window.prompt('What is wrong with this listing?');
    if (!reason?.trim()) return;
    const res = await api.post<{ data?: { reference?: string } }>('/reports', { type, id, reason: reason.trim() });
    setRef(res?.data?.reference ?? 'sent');
  });
  if (!user) return null;
  return (
    <>
      <button type="button" className="directory-report" onClick={() => void report.run()} disabled={report.pending || !!ref}>
        {ref ? `Reported (${ref})` : 'Report'}
      </button>
      {report.error && <Alert>{report.error}</Alert>}
    </>
  );
}
