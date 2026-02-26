import { z } from 'zod';
import { insertItinerarySchema, itineraries } from './schema';

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  itineraries: {
    list: {
      method: 'GET' as const,
      path: '/api/itineraries' as const,
      input: z.object({
        isPublic: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof itineraries.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/itineraries/:id' as const,
      responses: {
        200: z.custom<typeof itineraries.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    generate: {
      method: 'POST' as const,
      path: '/api/itineraries/generate' as const,
      input: z.object({
        destination: z.string().min(1, "Destination is required"),
        days: z.number().min(1, "Must be at least 1 day").max(30, "Maximum 30 days"),
        budget: z.string().min(1, "Budget is required"),
        preferences: z.string().optional(),
        isPublic: z.boolean().optional().default(true),
      }),
      responses: {
        201: z.custom<typeof itineraries.$inferSelect>(),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type GenerateItineraryInput = z.infer<typeof api.itineraries.generate.input>;
export type ItineraryResponse = z.infer<typeof api.itineraries.generate.responses[201]>;
export type ItineraryListResponse = z.infer<typeof api.itineraries.list.responses[200]>;
