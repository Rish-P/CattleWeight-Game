import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const cattle = pgTable("cattle", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  breed: text("breed").notNull(),
  sex: text("sex").notNull(),
  age: real("age").notNull(),
  originalWeight: integer("original_weight").notNull(),
  imageUrl: text("image_url").notNull(),
});

export const assessments = pgTable("assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  cattleId: varchar("cattle_id").references(() => cattle.id).notNull(),
  userWeight: integer("user_weight").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertCattleSchema = createInsertSchema(cattle).omit({
  id: true,
});

export const insertAssessmentSchema = createInsertSchema(assessments).omit({
  id: true,
  createdAt: true,
});

export type InsertCattle = z.infer<typeof insertCattleSchema>;
export type Cattle = typeof cattle.$inferSelect;
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
export type Assessment = typeof assessments.$inferSelect;

export type CattleWithAssessment = Cattle & {
  userWeight?: number;
  assessed?: boolean;
};

export type AssessmentWithCattle = Assessment & {
  cattle: Cattle;
};
