import { useState, type FormEvent } from 'react';
import { Alert, TextField } from '../components/Field';
import { useAuth } from '../lib/auth';
import { media } from '../lib/media';
import { useMutation } from '../lib/useApi';
import { AuthShell } from './AuthShell';

export function MfaSignIn({ token, channel, onSuccess, onBack }: {
  token: string;
  channel?: string;
  onSuccess: () => void;
  onBack: () => void;
}) {
  const { verifyMfa } = useAuth();
  const [code, setCode] = useState('');
  const confirmation = useMutation(() => verifyMfa(token, code));

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (code.length === 6 && !confirmation.pending && (await confirmation.run())?.token) onSuccess();
  }

  return (
    <AuthShell title="Confirm it's you" image={media.stadiumTunnel}
      subtitle={'Enter the 6-digit code we sent to your ' + (channel === 'phone' ? 'phone.' : 'email.')}>
      <form onSubmit={submit}>
        {confirmation.error && <Alert>{confirmation.error}</Alert>}
        <TextField label="Verification code" className="otp-input" inputMode="numeric" autoComplete="one-time-code"
          maxLength={6} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))} required autoFocus />
        <button className="button button-green auth-submit" type="submit" disabled={confirmation.pending || code.length < 6}>
          {confirmation.pending ? 'Verifying…' : 'Verify and sign in'}
        </button>
        <div className="step-actions">
          <button className="button button-outline" type="button" onClick={onBack}>Back</button>
        </div>
      </form>
    </AuthShell>
  );
}
