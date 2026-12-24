import { api } from '../../lib/api';
import { useApi, useMutation } from '../../lib/useApi';
import { Alert } from '../../components/Field';
import { Panel, Section } from '../ui';

type Consent = { type: string; withdrawable: boolean; granted: boolean; version: string | null };
type ConsentData = { current_version: string; consents: Consent[] };

const COPY: Record<string, [string, string]> = {
  terms: ['Terms of Service', 'Required to use Afrisport Connect.'],
  privacy: ['Privacy Policy', 'Required to use Afrisport Connect.'],
  marketing: ['Offers and partner updates', 'Occasional emails about offers from clubs and partners.'],
  analytics: ['Usage analytics', 'Helps us improve the app. No personal data is sold.'],
  location: ['Location for nearby clubs', 'Used to suggest chapters and events near you.'],
};

/** AUTH-006: versioned, withdrawable consent records. */
export function ConsentSection() {
  const consents = useApi<ConsentData>('/auth/consents');
  const toggle = useMutation(async (c: Consent) => {
    if (c.granted) await api.delete(`/auth/consents/${c.type}`);
    else await api.post('/auth/consents', { type: c.type });
    consents.reload();
  });

  return (
    <Section title="Privacy & consent">
      <Panel>
        {toggle.error && <Alert>{toggle.error}</Alert>}
        {consents.loading && <p className="muted" style={{ margin: 0 }}>Loading consents…</p>}
        <div className="stack">
          {consents.data?.consents.map((c) => {
            const [label, hint] = COPY[c.type] ?? [c.type, ''];
            return (
              <label key={c.type} className="field-check" style={{ marginBottom: 0 }}>
                <input
                  type="checkbox"
                  checked={c.granted}
                  disabled={!c.withdrawable || toggle.pending}
                  onChange={() => void toggle.run(c)}
                />
                <span>
                  {label}
                  {c.version && <small className="muted"> · v{c.version}</small>}
                  <small className="muted" style={{ display: 'block' }}>{hint}</small>
                </span>
              </label>
            );
          })}
        </div>
      </Panel>
    </Section>
  );
}
