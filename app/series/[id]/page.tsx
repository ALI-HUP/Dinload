"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { moviesData } from "@/data/movies";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteMap from "@/components/SiteMap";
import StarIcon from "@mui/icons-material/Star";
import ScheduleIcon from "@mui/icons-material/Schedule";
import LanguageIcon from "@mui/icons-material/Language";
import DownloadIcon from "@mui/icons-material/Download";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SectionTitle from "@/components/SectionTitle";

export default function MovieDetails() {
  const params = useParams();
  const movie = moviesData.find((m) => m.id === params.id);

  const [openSeason, setOpenSeason] = useState<string | null>("1");
  const [openQuality, setOpenQuality] = useState<string | null>(null);

  if (!movie) {
    return (
      <main className="min-h-screen flex flex-col items-center bg-bg-primary text-text-primary">
        <Navbar variant="return" />
        <section className="page-shell">
          <h1 className="text-center text-xl font-black">
            فیلم یا سریال مورد نظر یافت نشد.
          </h1>
        </section>
        <SiteMap />
        <Footer />
      </main>
    );
  }

  return (
    <main
      className="min-h-screen flex flex-col bg-bg-primary text-text-primary"
      dir="rtl"
    >
      <Navbar variant="return" />

      <section className="relative w-full max-w-400 mx-auto min-h-[min(70svh,44rem)] overflow-hidden -mt-20 md:-mt-22">
        <div className="absolute inset-0 z-0">
          {movie.backdrop && (
            <img
              src={movie.backdrop}
              alt="backdrop"
              className="w-full h-full object-cover opacity-60"
            />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-bg-primary via-bg-primary/45 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 min-h-[min(70svh,44rem)] flex flex-col justify-end pt-28 pb-10">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-8">
            {movie.image && (
              <div className="w-48 md:w-64 aspect-2/3 rounded-4xl overflow-hidden shadow-2xl border-2 border-white/10 shrink-0">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="flex flex-col items-center md:items-start gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-1.5 md:h-12 md:w-2 bg-blue-bold rounded-full shadow-[0_0_15px_rgba(2,132,199,0.5)]" />
                <h1 className="text-3xl md:text-6xl font-black leading-tight">
                  {movie.enTitle}
                </h1>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                {movie.score && (
                  <div className="flex items-center gap-1 bg-yellow-500/10 text-yellow-500 px-3 py-1.5 rounded-xl border border-yellow-500/20 font-black text-sm">
                    <StarIcon sx={{ fontSize: 18 }} /> {movie.score}
                  </div>
                )}

                {movie.duration && (
                  <div className="flex items-center gap-1 bg-white/5 text-text-primary/60 px-3 py-1.5 rounded-xl border border-white/10 font-bold text-sm">
                    <ScheduleIcon sx={{ fontSize: 18 }} /> {movie.duration}
                  </div>
                )}

                {movie.subtitle && (
                  <div className="flex items-center gap-1 bg-white/5 text-text-primary/60 px-3 py-1.5 rounded-xl border border-white/10 font-bold text-sm">
                    <LanguageIcon sx={{ fontSize: 18 }} /> {movie.subtitle}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell">
        {movie.description && (
          <div className="flex flex-col gap-4">
            <SectionTitle>خلاصه داستان</SectionTitle>
            <p className="text-base md:text-lg text-text-primary/80 leading-8 md:leading-9 max-w-3xl">
              {movie.description}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-6">
          <SectionTitle>
            باکس دانلود {movie.isSeries ? "سریال" : "فیلم"}
          </SectionTitle>

          {movie.isSeries &&
            movie.seasons?.map((season) => (
              <div key={season.seasonNumber} className="flex flex-col gap-4">
                <button
                  onClick={() =>
                    setOpenSeason(
                      openSeason === season.seasonNumber
                        ? null
                        : season.seasonNumber,
                    )
                  }
                  className="w-full flex items-center justify-between p-6 bg-blue-bold/10 border-2 border-blue-bold/20 rounded-3xl md:rounded-4xl hover:border-blue-bold transition-all group"
                >
                  <span className="text-xl md:text-2xl font-black text-text-primary">
                    فصل {season.seasonNumber}
                  </span>
                  <KeyboardArrowDownIcon
                    className={`transition-transform duration-300 ${
                      openSeason === season.seasonNumber
                        ? "rotate-180 text-blue-bold"
                        : "opacity-40"
                    }`}
                  />
                </button>

                {openSeason === season.seasonNumber && (
                  <div className="flex flex-col gap-3 pr-4 md:pr-10">
                    {season.qualities.map((q, index) => {
                      const qualityKey = `${season.seasonNumber}-${index}`;

                      return (
                        <div key={qualityKey} className="flex flex-col gap-2">
                          <button
                            onClick={() =>
                              setOpenQuality(
                                openQuality === qualityKey ? null : qualityKey,
                              )
                            }
                            className="w-full flex items-center justify-between p-4 bg-bg-light/50 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-3xl hover:border-blue-bold/40 transition-all"
                          >
                            <div className="flex items-center gap-4">
                              <span className="font-black text-blue-bold text-lg">
                                {q.quality}
                              </span>
                              <span className="text-xs font-bold opacity-40 uppercase tracking-widest">
                                {q.type}
                              </span>
                            </div>
                            <KeyboardArrowDownIcon
                              fontSize="small"
                              className={`transition-transform ${
                                openQuality === qualityKey
                                  ? "rotate-180 text-blue-bold"
                                  : "opacity-40"
                              }`}
                            />
                          </button>

                          {openQuality === qualityKey && (
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 mt-2">
                              {q.episodes.map((ep) => (
                                <div
                                  key={ep.number}
                                  className="flex flex-col gap-2"
                                >
                                  <a
                                    href={ep.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex flex-col items-center justify-center p-4 bg-bg-light border-2 border-white/5 rounded-2xl hover:border-blue-bold hover:scale-[1.03] transition-all group active:scale-95"
                                  >
                                    <span className="font-black text-base text-text-primary group-hover:text-blue-bold">
                                      قسمت {ep.number}
                                    </span>
                                    <span className="text-xs font-bold opacity-60 group-hover:opacity-100">
                                      {ep.size}
                                    </span>
                                  </a>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

          {!movie.isSeries &&
            movie.links?.map((link, index) => (
              <div
                key={`${link.quality}-${index}`}
                className="flex items-center justify-between p-4 md:p-6 bg-bg-light/50 backdrop-blur-xl border-2 border-blue-bold/20 rounded-3xl md:rounded-4xl hover:border-blue-bold transition-all group"
              >
                <div className="flex items-center gap-4 md:gap-8">
                  <span className="text-xl md:text-2xl font-black text-blue-bold">
                    {link.quality}
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold opacity-40 uppercase">
                      Size
                    </span>
                    <span className="text-sm md:text-base font-black">
                      {link.size}
                    </span>
                  </div>
                </div>

                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-blue-bold px-5 md:px-10 font-bold"
                >
                  <DownloadIcon /> دانلود
                </a>
              </div>
            ))}
        </div>
      </section>

      <SiteMap />
      <Footer />
    </main>
  );
}
