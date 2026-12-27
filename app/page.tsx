"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CategorySection from "@/components/CategorySection";
import Badge from "@/components/Badge";
import Navbar from "@/components/Navbar";
import SiteMap from "@/components/SiteMap";

const movies = [
  {
    title: "Arcane",
    year: "2021",
    genre: "Animation",
    image: "/poster/arcane.jpg",
  },
  {
    title: "The Further Mis-Adventures of Cliff Booth",
    year: "2026",
    genre: "Action",
    image: "/poster/The Further Mis-Adventures of Cliff Booth.jpeg",
  },
  { title: "Loki", year: "2021", genre: "Sci-Fi", image: "/poster/loki.jpg" },
  {
    title: "True Detective",
    year: "2014",
    genre: "Crime",
    image: "/poster/true-detective.jpg",
  },
  {
    title: "Wonder Woman",
    year: "2017",
    genre: "Action",
    image: "/poster/wonder-woman.jpg",
  },
];

const categories = ["آخرین فیلم‌ها", "سریال‌های به‌روز", "انیمیشن‌ها", "انیمه"];

const toSlug = (title: string) =>
  title.toLowerCase().trim().replace(/\s+/g, "-");

export default function Home() {
  const [index, setIndex] = useState(0);
  const swiped = useRef(false);
  const active = movies[index];

  const go = (step: number) =>
    setIndex((prev) => (prev + step + movies.length) % movies.length);

  useEffect(() => {
    const timer = setTimeout(() => go(1), 5000);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <main
      className="min-h-screen flex flex-col items-center overflow-x-hidden"
      dir="rtl"
    >
      <div className="relative z-50 w-full">
        <Navbar variant="home" />
      </div>

      <section className="relative w-full max-w-400 mx-auto -mt-20 md:-mt-22 lg:min-h-[min(100svh,56rem)] flex flex-col-reverse lg:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-6 px-4 sm:px-8 md:px-12 lg:px-22 2xl:px-32 pt-24 md:pt-28 pb-16 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            key={active.image}
            src={active.image}
            alt=""
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-linear-to-t from-bg-primary via-bg-primary/45 to-transparent" />
        </div>

        <div className="relative z-10 w-full lg:w-[45%] flex flex-col items-center lg:items-start text-center lg:text-right gap-4 md:gap-6">
          <div className="w-full min-h-24 md:min-h-40 flex items-center justify-center lg:justify-start">
            <h1
              dir="auto"
              title={active.title}
              className={`w-full text-center lg:text-right font-black uppercase tracking-tight leading-tight text-balance line-clamp-3 drop-shadow-2xl ${
                active.title.length > 22
                  ? "text-2xl sm:text-4xl md:text-5xl xl:text-6xl"
                  : "text-4xl sm:text-5xl md:text-6xl xl:text-7xl 2xl:text-8xl"
              }`}
            >
              {active.title}
            </h1>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-2 md:gap-3">
            <Badge variant="blue" className="text-sm md:text-base px-3 py-1.5">
              {active.genre}
            </Badge>
            <Badge
              variant="yellow"
              className="text-sm md:text-base px-3 py-1.5"
            >
              8.5 ★
            </Badge>
            <Badge variant="white" className="text-sm md:text-base px-3 py-1.5">
              {active.year}
            </Badge>
          </div>

          <Button
            variant="white"
            text="تماشا کنید"
            icon={<VisibilityIcon />}
            className="w-full max-w-xs sm:w-auto min-h-12 md:min-h-14 md:text-lg md:px-10"
            onClick={() => console.log("Watch Clicked")}
          />
        </div>

        <div className="relative z-10 w-full lg:w-[55%] flex flex-col items-center gap-1 [--card:clamp(10rem,47vw,13.5rem)] sm:[--card:16rem] md:[--card:19rem] lg:[--card:min(20vw,calc((100svh-14rem)/1.5))] 2xl:[--card:min(19vw,26rem)]">
          <motion.div
            className="relative w-full h-[calc(var(--card)*1.5+1rem)] touch-pan-y select-none cursor-grab active:cursor-grabbing"
            onPointerDown={() => (swiped.current = false)}
            onPanStart={() => (swiped.current = true)}
            onPanEnd={(_, info) => {
              if (info.offset.x > 40) go(-1);
              else if (info.offset.x < -40) go(1);
            }}
          >
            {movies.map((movie, i) => {
              let position = i - index;
              if (position > 2) position -= movies.length;
              if (position < -2) position += movies.length;
              const distance = Math.abs(position);
              const isActive = distance === 0;

              return (
                <div
                  key={movie.title}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  style={{ zIndex: 30 - distance }}
                >
                  <motion.div
                    animate={{
                      x: `${position * 56}%`,
                      scale: [1, 0.82, 0.66][distance],
                      opacity: [1, 0.85, 0.45][distance],
                    }}
                    initial={false}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    className={`group relative w-(--card) aspect-2/3 overflow-hidden rounded-3xl shadow-[0_10px_24px_rgba(0,0,0,0.35)] lg:shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-auto ${isActive ? "ring-2 ring-text-primary/50" : ""}`}
                  >
                    <img
                      src={movie.image}
                      alt={movie.title}
                      draggable={false}
                      className={`w-full h-full object-cover transition-transform duration-700 ${isActive ? "group-hover:scale-105" : ""}`}
                    />

                    {isActive ? (
                      <Link
                        href={`/movie/${toSlug(movie.title)}`}
                        aria-label={`تماشای ${movie.title}`}
                        draggable={false}
                        onClick={(e) => swiped.current && e.preventDefault()}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <PlayCircleIcon
                          sx={{
                            fontSize: { xs: 56, md: 72 },
                            color: "white",
                            filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))",
                          }}
                        />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        aria-label={`نمایش ${movie.title}`}
                        onClick={() => !swiped.current && setIndex(i)}
                        className="absolute inset-0 bg-bg-dark/30"
                      />
                    )}
                  </motion.div>
                </div>
              );
            })}
          </motion.div>

          <div className="flex items-center" dir="ltr">
            {movies.map((movie, i) => (
              <button
                key={movie.title}
                type="button"
                aria-label={`اسلاید ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className="p-2"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${i === index ? "w-7 bg-blue-bold" : "w-2 bg-text-primary/40"}`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="w-full relative z-30 flex flex-col items-center -mt-8 gap-4 md:gap-8 pb-8">
        {categories.map((title, c) => (
          <div
            key={title}
            className="w-full flex flex-col items-center gap-4 md:gap-8"
          >
            {c > 0 && (
              <div className="h-px w-3/4 max-w-6xl bg-linear-to-r from-transparent via-text-primary/25 to-transparent" />
            )}
            <CategorySection title={title} items={[...movies, ...movies]} />
          </div>
        ))}
      </div>

      <SiteMap wide />
      <Footer />
    </main>
  );
}
