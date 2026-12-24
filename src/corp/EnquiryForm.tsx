import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { useMutation } from '../lib/useApi';
import { Alert, SelectField, TextField } from '../components/Field';
import type { FormKey } from './content';

type Field = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'url' | 'textarea' | 'select';
  options?: string[];
  required?: boolean;
};

type FormDef = {
  /** Stored as the support-ticket category (max 40 chars). */
  category: string;
  subject: string;
  submit: string;
  fields: Field[];
};

const nameEmail: Field[] = [
  { name: 'name', label: 'Your name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
];

const org: Field[] = [
  { name: 'organisation', label: 'Organisation name', required: true },
  { name: 'country', label: 'Country', required: true },
  ...nameEmail,
  { name: 'phone', label: 'Phone', type: 'tel' },
];

/** Field lists follow the playbook (§7.5 partner application, §10.4 donation, §13.1 contact). */
export const forms: Record<FormKey, FormDef> = {
  contact: {
    category: 'contact',
    subject: 'Website enquiry',
    submit: 'Send message',
    fields: [
      {
        name: 'topic',
        label: 'Enquiry category',
        type: 'select',
        required: true,
        options: [
          'General Enquiry',
          'Partnerships',
          'Sponsorship',
          'Investor Relations',
          'Clubs and Federations',
          'Athlete Enquiries',
          'Media',
          'Commercial Services',
          'CSR and Impact',
          'Technical Support',
          'Membership',
        ],
      },
      ...nameEmail,
      { name: 'phone', label: 'Phone', type: 'tel' },
      { name: 'message', label: 'Message', type: 'textarea', required: true },
    ],
  },
  partner: {
    category: 'partnership',
    subject: 'Partner application',
    submit: 'Submit application',
    fields: [
      ...org,
      { name: 'orgType', label: 'Organisation type', required: true },
      { name: 'website', label: 'Website', type: 'url' },
      { name: 'role', label: 'Your role' },
      { name: 'area', label: 'Proposed partnership area', required: true },
      { name: 'objectives', label: 'Objectives', type: 'textarea', required: true },
      { name: 'contribution', label: 'Proposed contribution or support', type: 'textarea' },
    ],
  },
  sponsor: {
    category: 'sponsorship',
    subject: 'Sponsorship enquiry',
    submit: 'Send enquiry',
    fields: [...org, { name: 'message', label: 'What would you like to achieve?', type: 'textarea', required: true }],
  },
  investor: {
    category: 'investor',
    subject: 'Investor enquiry',
    submit: 'Make an investor enquiry',
    fields: [
      ...org,
      { name: 'interest', label: 'Areas of interest', required: true },
      { name: 'message', label: 'Message', type: 'textarea', required: true },
    ],
  },
  media: {
    category: 'media',
    subject: 'Media enquiry',
    submit: 'Send media enquiry',
    fields: [
      { name: 'organisation', label: 'Media organisation', required: true },
      ...nameEmail,
      { name: 'phone', label: 'Phone', type: 'tel' },
      { name: 'deadline', label: 'Deadline (if any)' },
      { name: 'message', label: 'Your request', type: 'textarea', required: true },
    ],
  },
  commercial: {
    category: 'commercial',
    subject: 'Commercial enquiry',
    submit: 'Contact the commercial team',
    fields: [
      ...org,
      {
        name: 'topic',
        label: 'Interest',
        type: 'select',
        required: true,
        options: ['Advertising / media kit', 'Vendor registration', 'Marketplace participation', 'Event services', 'Merchandise', 'Other'],
      },
      { name: 'message', label: 'Message', type: 'textarea', required: true },
    ],
  },
  club: {
    category: 'club-registration',
    subject: 'Club / academy registration interest',
    submit: 'Send details',
    fields: [
      { name: 'organisation', label: 'Club or academy name', required: true },
      { name: 'country', label: 'Country', required: true },
      ...nameEmail,
      { name: 'phone', label: 'Phone', type: 'tel' },
      { name: 'message', label: 'About your club or academy', type: 'textarea' },
    ],
  },
  athlete: {
    category: 'athlete',
    subject: 'Athlete enquiry',
    submit: 'Send enquiry',
    fields: [
      ...nameEmail,
      { name: 'country', label: 'Country' },
      { name: 'sport', label: 'Sport and position' },
      { name: 'message', label: 'What are you looking for?', type: 'textarea', required: true },
    ],
  },
  csr: {
    category: 'csr',
    subject: 'CSR partnership enquiry',
    submit: 'Explore CSR partnerships',
    fields: [...org, { name: 'message', label: 'Programme areas of interest', type: 'textarea', required: true }],
  },
  donate: {
    category: 'donation-interest',
    subject: 'Donation interest',
    submit: 'Register interest',
    fields: [
      {
        name: 'purpose',
        label: 'Contribution purpose',
        type: 'select',
        required: true,
        options: [
          'Youth sports development',
          'Women and girls in sport',
          'Grassroots clubs',
          'Sports education and mentorship',
          'Environmental programmes',
          'Digital inclusion',
          'Project-specific contribution',
          'General impact support',
        ],
      },
      { name: 'amount', label: 'Indicative amount (optional)' },
      ...nameEmail,
      { name: 'phone', label: 'Phone', type: 'tel' },
      { name: 'country', label: 'Country' },
    ],
  },
  newsletter: {
    category: 'newsletter',
    subject: 'Newsletter subscription',
    submit: 'Subscribe',
    fields: [{ name: 'email', label: 'Email', type: 'email', required: true }],
  },
};

export function EnquiryForm({ form }: { form: FormKey }) {
  const def = forms[form];
  const [sent, setSent] = useState(false);

  const send = useMutation(async (el: HTMLFormElement) => {
    const data = new FormData(el);
    const val = (k: string) => String(data.get(k) ?? '').trim();
    const message = def.fields
      .filter((f) => f.name !== 'email')
      .map((f) => [f.label, val(f.name)] as const)
      .filter(([, v]) => v)
      .map(([l, v]) => `${l}: ${v}`)
      .join('\n');
    await api.post('/support/tickets', {
      category: def.category,
      subject: def.subject,
      name: val('name') || val('organisation') || undefined,
      email: val('email'),
      message: message || def.subject,
    });
    el.reset();
    setSent(true);
  });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(false);
    void send.run(e.currentTarget);
  };

  if (sent) {
    return (
      <Alert kind="success">
        Thank you — your {form === 'newsletter' ? 'subscription' : 'message'} has been received. Our team will respond through the
        details you provided.
      </Alert>
    );
  }

  return (
    <form className="corp-form" onSubmit={onSubmit}>
      {send.error && <Alert>{send.error}</Alert>}
      <div className="corp-form-grid">
        {def.fields.map((f) =>
          f.type === 'textarea' ? (
            <label key={f.name} className="field corp-form-wide">
              <span className="field-label">{f.label}</span>
              <textarea className="field-input" name={f.name} required={f.required} rows={4} maxLength={2000} />
            </label>
          ) : f.type === 'select' ? (
            <SelectField key={f.name} label={f.label} name={f.name} required={f.required} defaultValue="">
              <option value="" disabled>
                Select…
              </option>
              {f.options?.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </SelectField>
          ) : (
            <TextField key={f.name} label={f.label} name={f.name} type={f.type ?? 'text'} required={f.required} maxLength={160} />
          ),
        )}
      </div>
      <label className="field-check">
        <input type="checkbox" name="consent" required />
        <span>
          I agree that AfriSport Connect may use these details to respond to my enquiry, as described in the{' '}
          <Link to="/privacy">privacy policy</Link>.
        </span>
      </label>
      <button className="button button-green" type="submit" disabled={send.pending}>
        {send.pending ? 'Sending…' : def.submit}
      </button>
    </form>
  );
}
