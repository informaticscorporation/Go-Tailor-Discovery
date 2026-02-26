import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

async function generateItineraryContent(destination: string, days: number, budget: string, preferences?: string) {
  const prompt = `Create a detailed ${days}-day travel itinerary for ${destination}. 
Budget: ${budget}.
Preferences: ${preferences || "None"}.
Format the response as JSON with the following structure:
{
  "destination": "${destination}",
  "days": [
    {
      "dayNumber": 1,
      "theme": "Arrival and Exploration",
      "activities": [
        "Morning: Visit...",
        "Afternoon: Lunch at...",
        "Evening: Dinner..."
      ]
    }
  ],
  "estimatedCost": "Total estimated cost details",
  "tips": ["Tip 1", "Tip 2"]
}`;

  const response = await openai.chat.completions.create({
    model: "gpt-5.1",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
  });

  return JSON.parse(response.choices[0]?.message?.content || "{}");
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.itineraries.list.path, async (req, res) => {
    try {
      const isPublic = req.query.isPublic as string | undefined;
      const results = await storage.getItineraries(isPublic);
      res.json(results);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.itineraries.get.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });
      const itinerary = await storage.getItinerary(id);
      if (!itinerary) {
        return res.status(404).json({ message: "Itinerary not found" });
      }
      res.json(itinerary);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.itineraries.generate.path, async (req, res) => {
    try {
      const input = api.itineraries.generate.input.parse(req.body);
      
      const content = await generateItineraryContent(
        input.destination,
        input.days,
        input.budget,
        input.preferences
      );

      const itinerary = await storage.createItinerary({
        title: `${input.days} Days in ${input.destination}`,
        destination: input.destination,
        days: input.days,
        budget: input.budget,
        preferences: input.preferences || null,
        isPublic: input.isPublic ?? true,
        content: content,
      });

      res.status(201).json(itinerary);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Generate error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  setTimeout(async () => {
    try {
      const existing = await storage.getItineraries();
      if (existing.length === 0) {
        await storage.createItinerary({
          title: "3 Days in Rome",
          destination: "Rome, Italy",
          days: 3,
          budget: "Medium",
          preferences: "History, Food",
          isPublic: true,
          content: {
            destination: "Rome, Italy",
            days: [
              {
                dayNumber: 1,
                theme: "Ancient Rome",
                activities: ["Morning: Colosseum", "Afternoon: Roman Forum", "Evening: Dinner in Trastevere"]
              },
              {
                dayNumber: 2,
                theme: "Vatican City",
                activities: ["Morning: Vatican Museums", "Afternoon: St. Peter's Basilica", "Evening: Gelato near Pantheon"]
              },
              {
                dayNumber: 3,
                theme: "City Center",
                activities: ["Morning: Trevi Fountain", "Afternoon: Spanish Steps", "Evening: Farewell dinner"]
              }
            ],
            estimatedCost: "$500 per person",
            tips: ["Wear comfortable shoes", "Book tickets in advance"]
          }
        });
      }
    } catch (e) {
      console.error("Seeding failed", e);
    }
  }, 1000);

  return httpServer;
}
