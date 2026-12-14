export * from './auth-schema'
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

/** Optional aggregate analytics only. Gameplay never reads or writes the database. */
export const campaignEventCounts = sqliteTable('campaign_event_counts', {
  id: text('id').primaryKey().notNull(),
  day: text('day').notNull(),
  campaignId: text('campaign_id').notNull(),
  eventName: text('event_name').notNull(),
  referralSource: text('referral_source').notNull(),
  count: integer('count').notNull().default(1),
  updatedAt: text('updated_at').notNull(),
})
