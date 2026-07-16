export type LocalizedText = { en: string; ar: string; so: string };

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface GalleryImage {
  url: string;
  alt: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorAvatar?: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
}

export interface BaseListing {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  coverImage: string;
  gallery: GalleryImage[];
  address: string;
  location: Coordinates;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  phone?: string;
  website?: string;
  featured?: boolean;
}

export interface Hotel extends BaseListing {
  priceRange: "$" | "$$" | "$$$" | "$$$$";
  amenities: string[];
  nearbyAttractionIds: string[];
}

export interface Restaurant extends BaseListing {
  cuisine: string[];
  priceRange: "$" | "$$" | "$$$";
  openingHours: string;
  menuHighlights: { name: string; price: string; description?: string }[];
  reservable: boolean;
}

export interface Cafe extends BaseListing {
  specialDrinks: string[];
  wifi: boolean;
  workingSpace: boolean;
  openingHours: string;
}

export interface Attraction extends BaseListing {
  history: string;
  bestTimeToVisit: string;
  entryFee: string;
  visitorTips: string[];
  nearbyRestaurantIds: string[];
  nearbyHotelIds: string[];
  category: "landmark" | "museum" | "market" | "nature" | "religious";
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverImage: string;
  category: "cultural" | "national" | "business" | "sports" | "concert";
  startDate: string;
  endDate: string;
  location: string;
  ticketInfo?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  author: string;
  publishedAt: string;
  readMinutes: number;
  category: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  placeCount: number;
}

export interface MapPoint {
  id: string;
  name: string;
  category:
    | "hotel"
    | "restaurant"
    | "hospital"
    | "bank"
    | "atm"
    | "mosque"
    | "shopping"
    | "museum"
    | "attraction";
  location: Coordinates;
}
