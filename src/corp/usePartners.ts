import { api, extractList, mediaUrl } from '../lib/api';
import { useApi } from '../lib/useApi';
import { partnerAds, type PartnerAd } from './partners';

type Campaign = {
  id: number;
  title: string;
  body?: string | null;
  creative_url?: string | null;
  target_url?: string | null;
  sponsor?: { name?: string; logo?: string | null; industry?: string | null } | null;
};

export type PartnerCard = PartnerAd & { id?: number };

/** Live campaigns from the admin dashboard when there are any, otherwise the built-in partner list. */
export function usePartners() {
  const { data } = useApi<unknown>('/campaigns');
  const live = extractList<Campaign>(data).filter((c) => c.target_url);
  const partners: PartnerCard[] = live.length
    ? live.map((c) => ({
        id: c.id,
        name: c.sponsor?.name ?? c.title,
        logo: mediaUrl(c.sponsor?.logo ?? c.creative_url) ?? '',
        url: c.target_url as string,
        tag: c.sponsor?.industry ?? 'Partner',
        blurb: c.body ?? c.title,
        bg: partnerAds.find((a) => a.url === c.target_url)?.bg,
      }))
    : partnerAds;
  const click = (id?: number) => {
    if (id) void api.post(`/campaigns/${id}/click`).catch(() => undefined);
  };
  return { partners, click };
}
