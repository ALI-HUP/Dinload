"use client";

import { useState } from "react";
import Footer from "@/components/Footer";
import AmbientGlow from "@/components/AmbientGlow";
import Button from "@/components/Button";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CategorySection from "@/components/CategorySection";
import Badge from "@/components/Badge";
import Navbar from "@/components/Navbar";
import SiteMap from "@/components/SiteMap";
import MovieSlider from "@/components/MovieSlider";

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

export default function Home() {
  const [index, setIndex] = useState(0);
  const active = movies[index];

  return (
    <main
      className="min-h-screen flex flex-col items-center overflow-x-hidden"
      dir="rtl"
    >
      <div className="relative z-50 w-full">
        <Navbar variant="home" />
      </div>

      <div className="relative w-full -mt-20 md:-mt-22">
        <AmbientGlow src={active.image} />
        <section className="relative w-full max-w-640 mx-auto lg:min-h-[min(100svh,64rem)] flex flex-col justify-center overflow-hidden">
          <div className="absolute inset-0 pointer-events-none min-[2561px]:mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <img
              key={active.image}
              src={active.image}
              alt=""
              className="w-full h-full object-cover object-[center_25%] opacity-60"
            />
            <div className="absolute inset-0 bg-linear-to-t from-bg-primary via-bg-primary/45 to-transparent" />
          </div>

          <div className="relative w-full max-w-7xl min-[2561px]:max-w-400 mx-auto flex flex-col-reverse lg:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-20 px-4 sm:px-10 pt-24 md:pt-28 pb-16 md:pb-20">
            <div className="relative z-10 w-full lg:w-[45%] flex flex-col items-center lg:items-start text-center lg:text-right gap-4 md:gap-6">
              <div className="w-full min-h-24 md:min-h-40 flex items-center justify-center lg:justify-start">
                <h1
                  dir="auto"
                  title={active.title}
                  className={`w-full text-center lg:text-right font-black uppercase tracking-tight leading-tight text-balance line-clamp-3 drop-shadow-2xl ${
                    active.title.length > 20
                      ? "text-2xl sm:text-4xl md:text-5xl xl:text-5xl"
                      : "text-4xl sm:text-5xl md:text-6xl xl:text-7xl 2xl:text-8xl"
                  }`}
                >
                  {active.title}
                </h1>
              </div>

              <div className="flex flex-wrap justify-center lg:justify-start gap-2 md:gap-3">
                <Badge variant="blue">{active.genre}</Badge>
                <Badge variant="yellow">8.5 ★</Badge>
                <Badge variant="white">{active.year}</Badge>
              </div>

              <Button
                variant="white"
                text="تماشا کنید"
                icon={<VisibilityIcon />}
                className="w-full max-w-xs sm:w-auto min-h-12 md:min-h-14 md:text-lg md:px-10"
                onClick={() => console.log("Watch Clicked")}
              />
            </div>

            <MovieSlider movies={movies} index={index} onChange={setIndex} />
          </div>
        </section>
      </div>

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
