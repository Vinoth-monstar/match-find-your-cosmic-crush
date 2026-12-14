export type CampaignConfig = {
  id: string
  enabled: boolean
  creatorName: string
  creatorInstagramUrl: string
  creatorLogoUrl: string
  monstarxInstagramUrl: string
  monstarxWebsiteUrl: string
  campaignUrl: string
  analyticsEnabled: boolean
}

/** Only enter approved names, permitted artwork and verified HTTPS URLs here.
 * Blank values are intentional, hidden placeholders — never publish guessed handles.
 * analyticsEnabled activates an optional first-party counter only AFTER visitor consent.
 */
export const mainCampaign: CampaignConfig = {
  id: 'rasi-match', enabled: true,
  creatorName: '', creatorInstagramUrl: '', creatorLogoUrl: '',
  monstarxInstagramUrl: '', monstarxWebsiteUrl: '', campaignUrl: '',
  analyticsEnabled: false,
}
export const creatorCampaigns: Record<string, CampaignConfig> = {
  creator01: { ...mainCampaign, id: 'creator01', enabled: false },
}
export function getCampaign(id?: string): CampaignConfig | undefined {
  if (!id || id === mainCampaign.id) return mainCampaign
  if (!Object.hasOwn(creatorCampaigns,id)) return undefined
  const campaign = creatorCampaigns[id]
  return campaign.enabled ? campaign : undefined
}
export function approvedHttpsUrl(value: string): string | undefined {
  if (!value) return undefined
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password ? url.href : undefined } catch { return undefined }
}
export function instagramUrl(value: string): string | undefined {
  const safe = approvedHttpsUrl(value)
  if (!safe) return undefined
  const url = new URL(safe)
  return ['instagram.com','www.instagram.com'].includes(url.hostname) ? safe : undefined
}
