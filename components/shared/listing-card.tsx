"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Heart, Loader2 } from "lucide-react";
import { RatingBadge } from "./rating-badge";
import { toggleFavoriteAction } from "@/lib/actions/favorites";

type ListingType = "hotel" | "restaurant" | "cafe" | "attraction";

export function ListingCard({
  href,
  image,
  title,
  subtitle,
  rating,
  reviewCount,
  tag,
  priceRange,
  listingType,
  listingId,
  initiallyFavorited = false,
  locale,
}: {
  href: string;
  image: string;
  title: string;
  subtitle: string;
  rating: number;
  reviewCount: number;
  tag?: string;
  priceRange?: string;
  /** Pass these two to show a working heart/favorite toggle on the card. */
  listingType?: ListingType;
  listingId?: string;
  initiallyFavorited?: boolean;
  locale?: string;
}) {
  const [favorited, setFavorited] = useState(initiallyFavorited);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function onToggleFavorite(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!listingType || !listingId) return;

    startTransition(async () => {
      const result = await toggleFavoriteAction(listingType, listingId);
      if (!result.ok) {
        if (result.error === "sign-in-required" && locale) {
          router.push(`/${locale}/auth/login?next=${encodeURIComponent(href)}`);
        }
        return;
      }
      setFavorited(result.favorited ?? false);
    });
  }

  return (
    <Link
      href={href}
      className="group block w-[280px] shrink-0 md:w-full overflow-hidden rounded-xl2 border border-ink/8 dark:border-white/10 bg-white dark:bg-white/5 shadow-card transition-transform hover:-translate-y-1"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 280px, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {tag && (
          <span className="absolute top-3 start-3 rounded-full bg-white/90 dark:bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-ink dark:text-sand">
            {tag}
          </span>
        )}
        {priceRange && (
          <span className="absolute top-3 end-3 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-white">
            {priceRange}
          </span>
        )}
        {listingType && listingId && (
          <button
            type="button"
            onClick={onToggleFavorite}
            disabled={isPending}
            aria-label={favorited ? "Remove from favorites" : "Save to favorites"}
            className="absolute bottom-3 end-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 dark:bg-ink/80 text-ink dark:text-sand hover:scale-105 transition-transform"
          >
            {isPending ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Heart size={14} fill={favorited ? "#F4B400" : "none"} color={favorited ? "#F4B400" : "currentColor"} />
            )}
          </button>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-semibold leading-snug line-clamp-1">{title}</h3>
        </div>
        <p className="mt-1 flex items-center gap-1 text-xs text-ink/55 dark:text-sand/55 line-clamp-1">
          <MapPin size={12} className="shrink-0" />
          {subtitle}
        </p>
        <div className="mt-3">
          <RatingBadge rating={rating} reviewCount={reviewCount} />
        </div>
      </div>
    </Link>
  );
}
