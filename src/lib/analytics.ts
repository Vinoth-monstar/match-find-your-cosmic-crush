import type { CampaignConfig } from '@/data/campaigns'

export const eventNames = ['campaign_view','game_start','rasi_selected','love_vibe_view','cosmic_match_view','compatibility_view','share_attempt','share_completed','card_download','link_copied','referral_view','creator_profile_click','monstarx_profile_click','replay'] as const
export type CampaignEvent = typeof eventNames[number]
export type AnalyticsPayload = {name: CampaignEvent; campaignId: string; referralSource: string; consent: true}
export const referralSources = ['instagram','whatsapp','shared','direct','other'] as const
export function referralSource(source: string): string { return (referralSources as readonly string[]).includes(source) ? source : source ? 'other' : 'direct' }

/** Optional, anonymous, event-based counts. No cookies, identifiers, signs, URL or IP in payloads. */
export function trackEvent(campaign: CampaignConfig, name: CampaignEvent, source: string, dedupeKey?: string): void {
  if (!campaign.analyticsEnabled || typeof window === 'undefined') return
  try {
    if (sessionStorage.getItem(`rasi:consent:${campaign.id}`) !== 'yes') return
    const key = `rasi:event:${campaign.id}:${dedupeKey ?? ''}`
    if (dedupeKey && sessionStorage.getItem(key)) return
    const payload: AnalyticsPayload = {name,campaignId:campaign.id,referralSource:referralSource(source),consent:true}
    const queued = navigator.sendBeacon?.('/api/campaign-events',new Blob([JSON.stringify(payload)],{type:'application/json'})) ?? false
    if (queued && dedupeKey) sessionStorage.setItem(key,'1')
  } catch { /* Analytics must never block the game, including when storage is denied. */ }
}
