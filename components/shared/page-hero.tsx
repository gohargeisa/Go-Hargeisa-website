import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  return (
    <section className="relative h-64 md:h-80 w-full overflow-hidden">
      <Image src={image} alt={title} fill priority className="object-cover" />
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center container-px text-center text-white">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
          {eyebrow}
        </span>
        <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">{title}</h1>
        {subtitle && <p className="mt-2 max-w-xl text-white/85 text-sm md:text-base">{subtitle}</p>}
      </div>
    </section>
  );
}
