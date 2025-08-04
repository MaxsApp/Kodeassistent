import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const codeRequests = pgTable("code_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  query: text("query").notNull(),
  language: text("language"),
  response: jsonb("response"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCodeRequestSchema = createInsertSchema(codeRequests).pick({
  query: true,
  language: true,
});

export type InsertCodeRequest = z.infer<typeof insertCodeRequestSchema>;
export type CodeRequest = typeof codeRequests.$inferSelect;

export interface CodeResponse {
  explanation: string;
  code: string;
  language: string;
  fileName: string;
  installationSteps: InstallationStep[];
  codeExplanation: CodeExplanation[];
  relatedResources: RelatedResource[];
}

export interface InstallationStep {
  step: number;
  title: string;
  description: string;
  command?: string;
  type: 'info' | 'command' | 'warning' | 'success';
}

export interface CodeExplanation {
  concept: string;
  description: string;
}

export interface RelatedResource {
  title: string;
  url: string;
  description: string;
}

export interface ChatResponse {
  message: string;
  type: 'conversation';
  timestamp: string;
}
