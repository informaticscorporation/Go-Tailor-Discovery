import { pgTable, text, serial, integer, boolean, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const itineraries = pgTable("itineraries", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  destination: text("destination").notNull(),
  days: integer("days").notNull(),
  budget: text("budget").notNull(),
  preferences: text("preferences"),
  content: json("content").notNull(), // Array of daily plans or detailed text
  isPublic: boolean("is_public").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertItinerarySchema = createInsertSchema(itineraries).omit({ 
  id: true, 
  createdAt: true 
});

export type Itinerary = typeof itineraries.$inferSelect;
export type InsertItinerary = z.infer<typeof insertItinerarySchema>;

export type GenerateItineraryRequest = {
  destination: string;
  days: number;
  budget: string;
  preferences?: string;
  isPublic?: boolean;
};

export type ItineraryResponse = Itinerary;
export type ItineraryListResponse = Itinerary[];
