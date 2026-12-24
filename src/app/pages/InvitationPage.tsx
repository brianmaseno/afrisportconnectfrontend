import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../../lib/api';
import { useApi, useMutation } from '../../lib/useApi';
import { Alert } from '../../components/Field';
import { PageHeader, Panel } from '../ui';

type Preview = { data: { club: { name: string; slug: string }; role: string; expires_at: string } };

/** AF-022: the invitee sees the organisation and role, then accepts. */
export function InvitationPage() {
  const { token = '' } = useParams();
  const invite = useApi<Preview>(token ? `/invitations/${encodeURIComponent(token)}` : null);
  const [done, setDone] = useState(false);
  const accept = useMutation(async () => {
    await api.post(`/invitations/${encodeURIComponent(token)}/accept`, {});
    setDone(true);
  });
  const club = invite.data?.data.club;

  return (
    <>
      <PageHeader title="Organisation invitation" subtitle="You have been invited to help manage an organisation's profile." />
      <Panel>
        {invite.loading && <p className="muted">Loading…</p>}
        {invite.error && <Alert>This invitation is not valid. It may have expired, been used or been sent to a different email address. Make sure you are signed in with the invited address.</Alert>}
        {accept.error && <Alert>{accept.error}</Alert>}
        {done && (
          <Alert kind="success">
            You can now manage {club?.name}. <Link to="/app/organisation">Open organisation profile</Link>
          </Alert>
        )}
        {club && !done && (
          <div className="stack">
            <p>
              <strong>{club.name}</strong> — role: organisation administrator. You will be able to submit profile updates for review.
            </p>
            <button className="btn" disabled={accept.pending} onClick={() => void accept.run()}>
              {accept.pending ? 'Accepting…' : 'Accept invitation'}
            </button>
          </div>
        )}
      </Panel>
    </>
  );
}
