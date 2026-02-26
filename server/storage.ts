import { itineraries, type InsertItinerary } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getItineraries(isPublic?: string): Promise<typeof itineraries.$inferSelect[]>;
  getItinerary(id: number): Promise<typeof itineraries.$inferSelect | undefined>;
  createItinerary(itinerary: InsertItinerary): Promise<typeof itineraries.$inferSelect>;
}

export class DatabaseStorage implements IStorage {
  async getItineraries(isPublic?: string) {
    if (isPublic) {
      const publicFlag = isPublic === "true";
      return await db.select().from(itineraries).where(eq(itineraries.isPublic, publicFlag));
    }
    return await db.select().from(itineraries);
  }

  async getItinerary(id: number) {
    const [itinerary] = await db.select().from(itineraries).where(eq(itineraries.id, id));
    return itinerary;
  }

  async createItinerary(insertItinerary: InsertItinerary) {
    const [itinerary] = await db.insert(itineraries).values(insertItinerary).returning();
    return itinerary;
  }
}

export const storage = new DatabaseStorage();
