// Hand-written to mirror supabase/schema.sql exactly. Once your project is
// connected, you can regenerate this with:
//   npx supabase gen types typescript --project-id <id> > types/database.ts
// The shape below intentionally matches what that command outputs
// (Row/Insert/Update/Relationships + Views/Functions/Enums/CompositeTypes)
// so it satisfies @supabase/supabase-js's GenericSchema constraint.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type ListingType = "hotel" | "restaurant" | "cafe" | "attraction";
type PriceRange = "$" | "$$" | "$$$" | "$$$$";
type ContentStatus = "draft" | "published" | "archived";
type UserRole = "user" | "business_owner" | "admin";
type AttractionCategory = "landmark" | "museum" | "market" | "nature" | "religious";
type EventCategory = "cultural" | "national" | "business" | "sports" | "concert";
type MapPointCategory =
  | "hotel" | "restaurant" | "hospital" | "bank" | "atm" | "mosque" | "shopping" | "museum" | "attraction";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string; full_name: string | null; avatar_url: string | null; role: UserRole;
          phone: string | null; created_at: string; updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["profiles"]["Row"]> & { id: string };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>;
        Relationships: [];
      };
      hotels: {
        Row: {
          id: string; slug: string; name: string; name_ar: string | null; name_so: string | null;
          short_description: string; description: string; description_ar: string | null;
          description_so: string | null; cover_image: string; gallery: Json; address: string;
          lat: number; lng: number; phone: string | null; website: string | null;
          price_range: PriceRange; amenities: string[]; rating: number; review_count: number;
          featured: boolean; status: ContentStatus; owner_id: string | null;
          created_at: string; updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["hotels"]["Row"]> & {
          slug: string; name: string; short_description: string; description: string;
          cover_image: string; address: string; lat: number; lng: number;
        };
        Update: Partial<Database["public"]["Tables"]["hotels"]["Row"]>;
        Relationships: [];
      };
      restaurants: {
        Row: {
          id: string; slug: string; name: string; name_ar: string | null; name_so: string | null;
          short_description: string; description: string; cover_image: string; gallery: Json;
          address: string; lat: number; lng: number; phone: string | null; website: string | null;
          cuisine: string[]; price_range: PriceRange; opening_hours: string | null; menu: Json;
          reservable: boolean; rating: number; review_count: number; featured: boolean;
          status: ContentStatus; owner_id: string | null; created_at: string; updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["restaurants"]["Row"]> & {
          slug: string; name: string; short_description: string; description: string;
          cover_image: string; address: string; lat: number; lng: number;
        };
        Update: Partial<Database["public"]["Tables"]["restaurants"]["Row"]>;
        Relationships: [];
      };
      cafes: {
        Row: {
          id: string; slug: string; name: string; name_ar: string | null; name_so: string | null;
          short_description: string; description: string; cover_image: string; gallery: Json;
          address: string; lat: number; lng: number; phone: string | null; special_drinks: string[];
          wifi: boolean; working_space: boolean; opening_hours: string | null; rating: number;
          review_count: number; featured: boolean; status: ContentStatus; owner_id: string | null;
          created_at: string; updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["cafes"]["Row"]> & {
          slug: string; name: string; short_description: string; description: string;
          cover_image: string; address: string; lat: number; lng: number;
        };
        Update: Partial<Database["public"]["Tables"]["cafes"]["Row"]>;
        Relationships: [];
      };
      attractions: {
        Row: {
          id: string; slug: string; name: string; name_ar: string | null; name_so: string | null;
          short_description: string; description: string; cover_image: string; gallery: Json;
          address: string; lat: number; lng: number; history: string | null;
          best_time_to_visit: string | null; entry_fee: string; visitor_tips: string[];
          category: AttractionCategory; rating: number; review_count: number; featured: boolean;
          status: ContentStatus; created_at: string; updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["attractions"]["Row"]> & {
          slug: string; name: string; short_description: string; description: string;
          cover_image: string; address: string; lat: number; lng: number;
        };
        Update: Partial<Database["public"]["Tables"]["attractions"]["Row"]>;
        Relationships: [];
      };
      events: {
        Row: {
          id: string; slug: string; title: string; title_ar: string | null; title_so: string | null;
          description: string; cover_image: string; category: EventCategory; start_date: string;
          end_date: string; location: string; ticket_info: string | null; status: ContentStatus;
          created_by: string | null; created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["events"]["Row"]> & {
          slug: string; title: string; description: string; cover_image: string;
          category: EventCategory; start_date: string; end_date: string; location: string;
        };
        Update: Partial<Database["public"]["Tables"]["events"]["Row"]>;
        Relationships: [];
      };
      articles: {
        Row: {
          id: string; slug: string; title: string; title_ar: string | null; title_so: string | null;
          excerpt: string; body: string; cover_image: string; category: string;
          author_id: string | null; read_minutes: number; status: ContentStatus;
          published_at: string | null; created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["articles"]["Row"]> & {
          slug: string; title: string; excerpt: string; body: string; cover_image: string;
        };
        Update: Partial<Database["public"]["Tables"]["articles"]["Row"]>;
        Relationships: [];
      };
      destinations: {
        Row: {
          id: string; slug: string; name: string; description: string; image: string;
          place_count: number; created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["destinations"]["Row"]> & {
          slug: string; name: string; description: string; image: string;
        };
        Update: Partial<Database["public"]["Tables"]["destinations"]["Row"]>;
        Relationships: [];
      };
      map_points: {
        Row: {
          id: string; name: string; category: MapPointCategory; lat: number; lng: number;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["map_points"]["Row"]> & {
          name: string; category: MapPointCategory; lat: number; lng: number;
        };
        Update: Partial<Database["public"]["Tables"]["map_points"]["Row"]>;
        Relationships: [];
      };
      reviews: {
        Row: {
          id: string; listing_type: ListingType; listing_id: string; user_id: string | null;
          rating: number; comment: string | null; created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["reviews"]["Row"]> & {
          listing_type: ListingType; listing_id: string; rating: number;
        };
        Update: Partial<Database["public"]["Tables"]["reviews"]["Row"]>;
        Relationships: [];
      };
      favorites: {
        Row: { id: string; user_id: string; listing_type: ListingType; listing_id: string; created_at: string };
        Insert: Partial<Database["public"]["Tables"]["favorites"]["Row"]> & {
          user_id: string; listing_type: ListingType; listing_id: string;
        };
        Update: Partial<Database["public"]["Tables"]["favorites"]["Row"]>;
        Relationships: [];
      };
      saved_trips: {
        Row: { id: string; user_id: string; title: string; notes: string | null; created_at: string };
        Insert: Partial<Database["public"]["Tables"]["saved_trips"]["Row"]> & { user_id: string; title: string };
        Update: Partial<Database["public"]["Tables"]["saved_trips"]["Row"]>;
        Relationships: [];
      };
      saved_trip_items: {
        Row: {
          id: string; trip_id: string; listing_type: ListingType; listing_id: string;
          day_number: number | null; sort_order: number | null;
        };
        Insert: Partial<Database["public"]["Tables"]["saved_trip_items"]["Row"]> & {
          trip_id: string; listing_type: ListingType; listing_id: string;
        };
        Update: Partial<Database["public"]["Tables"]["saved_trip_items"]["Row"]>;
        Relationships: [];
      };
      newsletter_subscribers: {
        Row: { id: string; email: string; locale: string | null; subscribed_at: string };
        Insert: Partial<Database["public"]["Tables"]["newsletter_subscribers"]["Row"]> & { email: string };
        Update: Partial<Database["public"]["Tables"]["newsletter_subscribers"]["Row"]>;
        Relationships: [];
      };
      contact_messages: {
        Row: {
          id: string; name: string; email: string; subject: string | null; message: string;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["contact_messages"]["Row"]> & {
          name: string; email: string; message: string;
        };
        Update: Partial<Database["public"]["Tables"]["contact_messages"]["Row"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      price_range: PriceRange;
      attraction_category: AttractionCategory;
      event_category: EventCategory;
      content_status: ContentStatus;
      listing_type: ListingType;
    };
    CompositeTypes: Record<string, never>;
  };
}
