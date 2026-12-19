import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert } from '../../components/Field';
import { api, ApiError, mediaUrl } from '../../lib/api';
import { useAuth } from '../../lib/auth';
import { formatDate, formatNumber, initials } from '../../lib/format';
import { brand } from '../../lib/media';
import type { Club, FanPassport, Subscription } from '../../lib/types';
import { useApi, useMutation } from '../../lib/useApi';
import { DataState, Panel } from '../ui';
import './passport.css';

type PassportPayload = FanPassport & {
  club?: Club | null;
  membership?: Subscription | null;
  loyalty_points?: number | null;
  loyalty_level?: string | null;
  impact_score?: { overall?: number | null } | null;
};

export function PassportPage() {
  const { user } = useAuth();
  const passport = useApi<PassportPayload>('/passport');
  const memberNumber = passport.data?.member_number;
  const storedQr = mediaUrl(passport.data?.qr_url);
  const [failedQr, setFailedQr] = useState<string | null>(null);
  const [failedAvatar, setFailedAvatar] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState('');

  const qr = useApi<{ qr_url?: string | null }>(
    memberNumber && (!storedQr || storedQr === failedQr) ? '/passport/qr' : null,
    [memberNumber],
  );
  const qrImage = mediaUrl(qr.data?.qr_url) ?? storedQr;
  const avatar = mediaUrl(user?.avatar);
  const club = passport.data?.club ?? user?.preferred_club;
  const clubLogo = mediaUrl(club?.logo);
  const tier = passport.data?.membership?.tier ?? user?.membership?.tier;
  const tierName = tier?.name ?? user?.passport_theme?.badge ?? 'Member';

  const download = useMutation(async () => {
    const pdf = await api.getFile('/passport/download');
    if (pdf.type !== 'application/pdf' || !pdf.size) {
      throw new ApiError('Your passport PDF is unavailable. Please try again.');
    }
    const href = URL.createObjectURL(pdf);
    const link = document.createElement('a');
    link.href = href;
    link.download = `Fan-Passport-${memberNumber}.pdf`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(href), 1000);
  });

  async function copyNumber() {
    if (!memberNumber) return;
    try {
      await navigator.clipboard.writeText(memberNumber);
      setCopyStatus('Member number copied.');
    } catch {
      setCopyStatus('Could not copy. You can select and copy the number on your card.');
    }
  }

  return (
    <div className="passport-page">
      <header className="passport-page-heading">
        <h1>Fan Passport</h1>
        <p>Your digital supporter ID for Afrisport Connect.</p>
      </header>

      <DataState
        loading={passport.loading}
        error={passport.error}
        data={memberNumber ? passport.data : null}
        onRetry={passport.reload}
        skeletonRows={2}
        empty={{
          title: 'No passport issued yet',
          body: 'A Fan Passport is issued with your membership.',
          action: <Link className="button button-green button-sm" to="/app/membership">View membership</Link>,
        }}
      >
        {(data) => (
          <>
            <div className="passport-layout">
              <article className="passport-card" aria-label="Digital Fan Passport">
                <header className="passport-top">
                  <span className="passport-brand">
                    <img src={brand.mark} alt="" width={42} height={42} />
                    <span><strong>Afrisport Connect</strong><span>Fan Passport</span></span>
                  </span>
                  <span className="passport-tier">{tierName}</span>
                </header>

                <div className="passport-identity">
                  {avatar && avatar !== failedAvatar ? (
                    <img src={avatar} className="passport-avatar" alt="" onError={() => setFailedAvatar(avatar)} />
                  ) : (
                    <span className="passport-avatar passport-avatar-fallback" aria-hidden="true">
                      {initials(user?.name)}
                    </span>
                  )}
                  <div>
                    <span className="passport-label">Cardholder</span>
                    <h2>{user?.name ?? 'Afrisport member'}</h2>
                  </div>
                </div>

                <dl className="passport-meta">
                  <div className="passport-member-number">
                    <dt>Member number</dt>
                    <dd>{data.member_number}</dd>
                  </div>
                  <div className="passport-club">
                    <dt>Club</dt>
                    <dd>{clubLogo && <img src={clubLogo} alt="" width={25} height={25} />}{club?.name ?? '—'}</dd>
                  </div>
                  <div>
                    <dt>Country</dt>
                    <dd>{user?.country?.flag_emoji && <span aria-hidden="true">{user.country.flag_emoji} </span>}{user?.country?.name ?? '—'}</dd>
                  </div>
                  <div>
                    <dt>Issued</dt>
                    <dd>{formatDate(data.issued_at)}</dd>
                  </div>
                </dl>
              </article>

              <section className="passport-tools" aria-labelledby="passport-verify-heading">
                <h2 id="passport-verify-heading">Verify your passport</h2>
                {qrImage && qrImage !== failedQr ? (
                  <div className="passport-code">
                    <img src={qrImage} width={146} height={146} alt="Signed Fan Passport verification QR code"
                      onError={() => setFailedQr(qrImage)} />
                    <p>Show this code to event staff to verify your supporter ID.</p>
                  </div>
                ) : (
                  <p className="passport-qr-message" role="status">
                    {qr.loading ? 'Loading your verification code…' : 'The QR code is unavailable. You can use your member number below.'}
                  </p>
                )}
                <div className="passport-actions">
                  <button className="button button-green button-sm" type="button" disabled={download.pending}
                    onClick={() => void download.run()}>
                    {download.pending ? 'Preparing PDF…' : 'Download PDF'}
                  </button>
                  <button className="button button-outline button-sm" type="button" onClick={() => void copyNumber()}>
                    Copy member number
                  </button>
                </div>
                {download.error && <Alert>{download.error}</Alert>}
                {copyStatus && <p className="passport-feedback" role="status">{copyStatus}</p>}
              </section>
            </div>

            <section className="passport-summary" aria-labelledby="passport-summary-heading">
              <h2 id="passport-summary-heading">Supporter activity</h2>
              <div className="passport-stats">
                <Panel className="passport-stat">
                  <span>Loyalty points</span>
                  <strong>{formatNumber(data.loyalty_points ?? user?.loyalty_points)}</strong>
                  {data.loyalty_level && <small>{data.loyalty_level}</small>}
                </Panel>
                <Panel className="passport-stat">
                  <span>Impact score</span>
                  <strong>{data.impact_score?.overall ?? '—'}</strong>
                </Panel>
                <Panel className="passport-stat">
                  <span>Referral code</span>
                  <strong>{user?.referral_code ?? '—'}</strong>
                </Panel>
              </div>
            </section>

            <section className="passport-membership" aria-labelledby="passport-membership-heading">
              <div>
                <h2 id="passport-membership-heading">Membership</h2>
                <p>{tier?.description || tierName}</p>
              </div>
              <Link className="button button-outline button-sm" to="/app/membership">Manage membership <span aria-hidden="true">→</span></Link>
            </section>
          </>
        )}
      </DataState>
    </div>
  );
}
