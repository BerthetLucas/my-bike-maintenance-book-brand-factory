import { boolean, pgTable, uuid, varchar } from 'drizzle-orm/pg-core';

export const brand = pgTable('brand', {
  id: uuid().primaryKey().defaultRandom(),
  name: varchar().notNull(),
  sparePartOnly: boolean().notNull(),
  bicycleOnly: boolean().notNull(),
});

export type DrizzleBrand = typeof brand.$inferSelect;
export type DrizzleNewBrand = typeof brand.$inferInsert;
