import { useEffect, useId, useRef, useState } from 'react';

type GoogleIdentity = {
  initialize: (options: { client_id: string; use_fedcm_for_button: boolean; callback: (response: { credential: string; state?: string }) => void }) => void;
  renderButton: (target: HTMLElement, options: { theme: string; size: string; text: string; width: number; state: string }) => void;
};

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim();
let googleScript: Promise<GoogleIdentity> | undefined;
let initialized = false;
const callbacks = new Map<string, (token: string) => void>();

function loadGoogle() {
  googleScript ??= new Promise<GoogleIdentity>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.onload = () => {
      const identity = (window as Window & { google?: { accounts?: { id?: GoogleIdentity } } }).google?.accounts?.id;
      if (identity) resolve(identity);
      else reject(new Error('Google Identity Services unavailable'));
    };
    script.onerror = () => reject(new Error('Google script unavailable'));
    document.head.append(script);
  });
  return googleScript;
}

export function GoogleButton({
  mode = 'signin_with',
  disabled = false,
  onCredential,
}: {
  mode?: 'signin_with' | 'signup_with' | 'continue_with';
  disabled?: boolean;
  onCredential: (token: string) => void;
}) {
  const target = useRef<HTMLDivElement>(null);
  const state = useId();
  const onResult = useRef(onCredential);
  onResult.current = onCredential;
  const [failed, setFailed] = useState(false);
  const label = mode === 'signup_with' ? 'Sign up with Google' : mode === 'continue_with' ? 'Continue with Google' : 'Sign in with Google';

  useEffect(() => {
    const mount = target.current;
    if (!clientId || !mount || disabled) return;
    let active = true;

    void loadGoogle().then((identity) => {
      if (!active) return;
      if (!initialized) {
        identity.initialize({
          client_id: clientId,
          use_fedcm_for_button: true,
          callback: ({ credential, state }) => {
            if (state && credential) callbacks.get(state)?.(credential);
          },
        });
        initialized = true;
      }
      callbacks.set(state, (credential) => onResult.current(credential));
      identity.renderButton(mount, { theme: 'outline', size: 'large', text: mode, width: Math.min(mount.clientWidth || 240, 360), state });
    }).catch(() => {
      if (active) setFailed(true);
    });

    return () => {
      active = false;
      callbacks.delete(state);
      mount.replaceChildren();
    };
  }, [mode, disabled, state]);

  return (
    <div className="google-auth">
      {(!clientId || failed || disabled) ? (
        <button className="button button-outline" type="button" disabled aria-describedby={!clientId || failed ? 'google-auth-status' : undefined}>
          {label}
        </button>
      ) : <div ref={target} className="google-auth-mount" />}
      {!clientId && <small id="google-auth-status">Google sign-in needs a web client ID.</small>}
      {failed && <small id="google-auth-status">Google sign-in could not load. Reload the page to try again.</small>}
    </div>
  );
}
