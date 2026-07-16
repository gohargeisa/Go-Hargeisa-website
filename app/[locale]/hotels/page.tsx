import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/lib/i18n/config";
import { getHotels } from "@/lib/data/hotels";
import { ListingCard } from "@/components/shared/listing-card";
import { PageHero } from "@/components/shared/page-hero";
import { SearchWithin } from "@/components/shared/search-within";
import { placeholderImage } from "@/lib/placeholder-image";

// Public content changes infrequently; revalidate hourly instead of
// rendering on every request (this page no longer reads cookies, so
// it's eligible for static generation + ISR).
export const revalidate = 3600;

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  return {
    title: "Hotels in Hargeisa — Where to Stay",
    description:
      "Browse the best hotels in Hargeisa, Somaliland, from business-friendly 4-star hotels to boutique stays. Prices, amenities, maps and reviews.",
    alternates: { canonical: `/${locale}/hotels` },
  };
}

export default async function HotelsPage({
  params: { locale },
  searchParams,
}: {
  params: { locale: Locale };
  searchParams: { q?: string };
}) {
  const t = await getTranslations("home");
  const common = await getTranslations("common");
  const hotels = await getHotels({ q: searchParams.q });

  return (
    <>
      <PageHero
        eyebrow="Stay"
        title={t("hotelsTitle")}
        subtitle={t("hotelsSubtitle")}
        image={placeholderImage("Hotels in Hargeisa", { tone: "primary" })}
      />
      <section className="container-px mx-auto py-14">
        <SearchWithin basePath={`/${locale}/hotels`} placeholder="Search hotels by name or area…" defaultValue={searchParams.q} />

        {hotels.length === 0 ? (
          <p className="mt-10 text-center text-ink/50 dark:text-sand/50">{common("noResults")}</p>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {hotels.map((h) => (
              <ListingCard
                key={h.id}
                href={`/${locale}/hotels/${h.slug}`}
                image={h.coverImage}
                title={h.name}
                subtitle={h.address}
                rating={h.rating}
                reviewCount={h.reviewCount}
                listingType="hotel"
                listingId={h.id}
                locale={locale}
                priceRange={h.priceRange}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
