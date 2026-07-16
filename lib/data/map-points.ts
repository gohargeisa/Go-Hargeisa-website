import { createPublicClient } from "@/lib/supabase/public";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { mapPoints as mockMapPoints } from "@/lib/mock-data";
import type { MapPoint } from "@/types";

export async function getMapPoints(): Promise<MapPoint[]> {
  if (!isSupabaseConfigured()) return mockMapPoints;

  const supabase = createPublicClient();

  const [{ data: hotelRows }, { data: restaurantRows }, { data: attractionRows }, { data: otherRows }] =
    await Promise.all([
      supabase.from("hotels").select("id, name, lat, lng").eq("status", "published"),
      supabase.from("restaurants").select("id, name, lat, lng").eq("status", "published"),
      supabase.from("attractions").select("id, name, lat, lng").eq("status", "published"),
      supabase.from("map_points").select("*"),
    ]);

  const points: MapPoint[] = [
    ...(hotelRows ?? []).map((r) => ({ id: r.id, name: r.name, category: "hotel" as const, location: { lat: r.lat, lng: r.lng } })),
    ...(restaurantRows ?? []).map((r) => ({ id: r.id, name: r.name, category: "restaurant" as const, location: { lat: r.lat, lng: r.lng } })),
    ...(attractionRows ?? []).map((r) => ({ id: r.id, name: r.name, category: "attraction" as const, location: { lat: r.lat, lng: r.lng } })),
    ...(otherRows ?? []).map((r) => ({ id: r.id, name: r.name, category: r.category as MapPoint["category"], location: { lat: r.lat, lng: r.lng } })),
  ];

  return points;
}
