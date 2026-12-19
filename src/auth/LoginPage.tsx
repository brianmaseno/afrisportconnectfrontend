import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthShell } from './AuthShell';
import { GoogleButton } from './GoogleButton';
import { MfaSignIn } from './MfaSignIn';
import { TextField, Alert } from '../components/Field';
import { PasswordField } from '../components/PasswordField';
import { useAuth } from '../lib/auth';
import { useMutation } from '../lib/useApi';
import type { LoginResult } from '../lib/types';

export function LoginPage() {
  const { login, loginGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/app';

  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');

  // Populated when the account has MFA switched on.
  const [mfaToken, setMfaToken] = useState<string | null>(null);
  const [mfaChannel, setMfaChannel] = useState<string>('');

  // Phone sign-in is not enabled yet, so the form is email only.
  const signIn = useMutation(async () => login({ email: identity.trim(), password }));
  const googleSignIn = useMutation(loginGoogle);

  function finishSignIn(result: LoginResult | null) {
    if (!result) return;

    if (result.requires_mfa && result.mfa_token) {
      setMfaToken(result.mfa_token);
      setMfaChannel(result.channel ?? '');
      return;
    }
    navigate(redirectTo, { replace: true });
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    finishSignIn(await signIn.run());
  }

  if (mfaToken) {
    return <MfaSignIn token={mfaToken} channel={mfaChannel} onBack={() => setMfaToken(null)}
      onSuccess={() => navigate(redirectTo, { replace: true })} />;
  }

  /* ---- Credentials step ---- */
  return (
    <AuthShell
      title="Welcome back."
      subtitle="Sign in to your Fan Passport, membership, tickets and community."
    >
      {googleSignIn.error && <Alert>{googleSignIn.error}</Alert>}
      <GoogleButton
        disabled={googleSignIn.pending || signIn.pending}
        onCredential={async (credential) => finishSignIn(await googleSignIn.run(credential))}
      />
      <div className="auth-divider">or use email</div>
      <form onSubmit={onSubmit} noValidate>
        {signIn.error && <Alert>{signIn.error}</Alert>}

        <TextField
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={identity}
          onChange={(e) => setIdentity(e.target.value)}
          error={signIn.fieldErrors?.email?.[0]}
          required
          autoFocus
        />

        <PasswordField
          label="Password"
          autoComplete="current-password"
          placeholder="Your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={signIn.fieldErrors?.password?.[0]}
          required
        />

        <button
          className="button button-green auth-submit"
          type="submit"
          disabled={signIn.pending || googleSignIn.pending}
        >
          {signIn.pending ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <AuthFooter />
    </AuthShell>
  );
}

function AuthFooter() {
  return (
    <div className="auth-footer">
      <span>
        New here? <Link to="/signup">Create an account</Link>
      </span>
      <Link to="/forgot-password">Forgot password?</Link>
    </div>
  );
}
