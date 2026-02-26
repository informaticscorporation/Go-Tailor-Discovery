import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type GenerateItineraryInput } from "@shared/routes";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useItineraries(isPublic?: string) {
  return useQuery({
    queryKey: [api.itineraries.list.path, isPublic],
    queryFn: async () => {
      const url = new URL(api.itineraries.list.path, window.location.origin);
      if (isPublic) url.searchParams.append("isPublic", isPublic);
      
      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch itineraries");
      
      const data = await res.json();
      return parseWithLogging(api.itineraries.list.responses[200], data, "itineraries.list");
    },
  });
}

export function useItinerary(id: number) {
  return useQuery({
    queryKey: [api.itineraries.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.itineraries.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch itinerary");
      
      const data = await res.json();
      return parseWithLogging(api.itineraries.get.responses[200], data, "itineraries.get");
    },
    enabled: !!id,
  });
}

export function useGenerateItinerary() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: GenerateItineraryInput) => {
      const validated = api.itineraries.generate.input.parse(data);
      const res = await fetch(api.itineraries.generate.path, {
        method: api.itineraries.generate.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.itineraries.generate.responses[400].parse(await res.json());
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to generate itinerary");
      }
      
      const responseData = await res.json();
      return parseWithLogging(api.itineraries.generate.responses[201], responseData, "itineraries.generate");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.itineraries.list.path] });
    },
  });
}
