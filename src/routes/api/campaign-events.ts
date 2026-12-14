import { createFileRoute } from '@tanstack/react-router'
import { eventNames, referralSources } from '@/lib/analytics'
import { getCampaign } from '@/data/campaigns'

export const Route = createFileRoute('/api/campaign-events')({
  server: {handlers: {POST: async ({request}) => {
    const origin = request.headers.get('origin')
    if (origin && origin !== new URL(request.url).origin) return new Response(null,{status:403})
    if (Number(request.headers.get('content-length') ?? '0') > 1024) return new Response(null,{status:413})
    try {
      const raw = await request.text()
      if (raw.length>1024) return new Response(null,{status:413})
      const input: unknown = JSON.parse(raw)
      if (!input || typeof input!=='object' || !('name' in input) || !('campaignId' in input) || !('consent' in input) || !('referralSource' in input)) return new Response(null,{status:400})
      if (input.consent!==true || typeof input.name!=='string' || !(eventNames as readonly string[]).includes(input.name) || typeof input.campaignId!=='string' || typeof input.referralSource!=='string' || !(referralSources as readonly string[]).includes(input.referralSource)) return new Response(null,{status:400})
      const campaign = getCampaign(input.campaignId)
      if (!campaign?.analyticsEnabled) return new Response(null,{status:204})
      const [{getDb},{campaignEventCounts},{sql},{calendarDateKey}] = await Promise.all([import('@/lib/db'),import('@/db/schema'),import('drizzle-orm'),import('@/lib/monstarx/calendar')])
      const now = new Date().toISOString()
      const day = calendarDateKey(now,'UTC')
      const id = [day,campaign.id,input.name,input.referralSource].join('|')
      const db = await getDb()
      await db.insert(campaignEventCounts).values({id,day,campaignId:campaign.id,eventName:input.name,referralSource:input.referralSource,count:1,updatedAt:now}).onConflictDoUpdate({target:campaignEventCounts.id,set:{count:sql`min(${campaignEventCounts.count} + 1, 100000)`,updatedAt:now}})
      return new Response(null,{status:204})
    } catch { return new Response(null,{status:400}) }
  }}}
})
