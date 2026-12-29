"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";

interface Movie {
  title: string;
  year: string;
  genre: string;
  image: string;
}

interface MovieSliderProps {
  movies: Movie[];
  index: number;
  onChange: (index: number) => void;
}

const toSlug = (title: string) =>
  title.toLowerCase().trim().replace(/\s+/g, "-");

export default function MovieSlider({
  movies,
  index,
  onChange,
}: MovieSliderProps) {
  const swiped = useRef(false);
  const [step, setStep] = useState(56);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const update = () => setStep(desktop.matches ? 44 : 56);
    update();
    desktop.addEventListener("change", update);
    return () => desktop.removeEventListener("change", update);
  }, []);

  const go = (step: number) =>
    onChange((index + step + movies.length) % movies.length);

  useEffect(() => {
    const timer = setTimeout(() => go(1), 5000);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div className="relative z-10 w-full lg:w-[55%] flex flex-col items-center gap-1 [--card:clamp(10rem,47vw,13.5rem)] sm:[--card:16rem] md:[--card:19rem] lg:[--card:min(17vw,calc((100svh-14rem)/1.5),18rem)] min-[2561px]:[--card:20rem]">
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
                  x: `${position * 53}%`,
                  scale: [1, 0.82, 0.66][distance],
                  opacity: [1, 0.9, 0.75][distance],
                }}
                initial={false}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 28,
                }}
                className={`group relative w-(--card) aspect-2/3 overflow-hidden rounded-3xl shadow-[0_10px_24px_rgba(0,0,0,0.35)] lg:shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-auto ${
                  isActive ? "ring-2 ring-text-primary/40" : ""
                }`}
              >
                <img
                  src={movie.image}
                  alt={movie.title}
                  draggable={false}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    isActive ? "group-hover:scale-105" : ""
                  }`}
                />

                {isActive ? (
                  <Link
                    href={`/series/${toSlug(movie.title)}`}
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
                    onClick={() => !swiped.current && onChange(i)}
                    className="absolute inset-0 bg-bg-dark/20"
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
            onClick={() => onChange(i)}
            className="p-2"
          >
            <span
              className={`block h-2 rounded-full transition-all ${
                i === index ? "w-7 bg-blue-bold" : "w-2 bg-text-primary/50"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
