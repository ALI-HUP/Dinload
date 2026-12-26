"use client";
import Badge from "@/components/Badge";
import Link from "next/link";

interface MovieCardProps {
  title: string;
  image: string;
  year: string;
  genre: string;
  score?: string;
}

export default function MovieCard({
  title,
  image,
  year,
  genre,
  score = "8.5",
}: MovieCardProps) {
  const movieSlug = title.toLowerCase().trim().replace(/\s+/g, "-");

  return (
    <Link href={`/movie/${movieSlug}`} className="group relative flex flex-col">
      <div className="relative aspect-2/3 w-full overflow-hidden rounded-2xl md:rounded-3xl border border-text-primary/5 shadow-2xl transition-all duration-500 group-hover:scale-[1.03] group-hover:border-blue-bold">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-bg-dark/95 via-bg-dark/30 via-35% to-transparent to-65% transition-opacity duration-300 flex flex-wrap content-end items-center justify-center gap-1.5 p-2 [@media(hover:hover)]:from-bg-dark/75 [@media(hover:hover)]:via-bg-dark/55 [@media(hover:hover)]:via-30% [@media(hover:hover)]:to-100% [@media(hover:hover)]:flex-col [@media(hover:hover)]:flex-nowrap [@media(hover:hover)]:justify-end [@media(hover:hover)]:gap-2 [@media(hover:hover)]:p-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100">
          <Badge
            variant="yellow"
            className="text-xs! md:text-sm! px-2! py-0.5!"
          >
            {score} ★
          </Badge>
          <Badge variant="blue" className="text-xs! md:text-sm! px-2! py-0.5!">
            {genre}
          </Badge>
        </div>
      </div>

      <div
        className="mt-2 px-2 text-left flex flex-col lg:flex-row lg:justify-between lg:gap-2"
        dir="ltr"
      >
        <h3
          title={title}
          className="text-sm md:text-base font-bold leading-snug line-clamp-3 md:line-clamp-2 lg:min-h-[2lh] text-text-primary group-hover:text-blue-bold transition-colors"
        >
          {title}
        </h3>
        <p className="mt-0.5 shrink-0 text-xs md:text-sm text-text-primary/60">
          {year}
        </p>
      </div>
    </Link>
  );
}
