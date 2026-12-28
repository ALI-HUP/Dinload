"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteMap from "@/components/SiteMap";
import SectionTitle from "@/components/SectionTitle";
import Tile from "@/components/Tile";
import MovieIcon from "@mui/icons-material/Movie";
import TheaterComedyIcon from "@mui/icons-material/TheaterComedy";
import PsychologyIcon from "@mui/icons-material/Psychology";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import SportsScoreIcon from "@mui/icons-material/SportsScore";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import GavelIcon from "@mui/icons-material/Gavel";
import HistoryEduIcon from "@mui/icons-material/HistoryEdu";
import StarIcon from "@mui/icons-material/Star";
import AnimationIcon from "@mui/icons-material/Animation";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const reveal: Variants = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

const categories = [
  {
    id: "action",
    fa: "اکشن",
    en: "Action",
    icon: <AutoAwesomeIcon fontSize="inherit" />,
    color: "from-orange-500/20",
  },
  {
    id: "drama",
    fa: "درام",
    en: "Drama",
    icon: <TheaterComedyIcon fontSize="inherit" />,
    color: "from-blue-500/20",
  },
  {
    id: "comedy",
    fa: "کمدی",
    en: "Comedy",
    icon: <TheaterComedyIcon fontSize="inherit" />,
    color: "from-yellow-400/20",
  },
  {
    id: "horror",
    fa: "ترسناک",
    en: "Horror",
    icon: <GavelIcon fontSize="inherit" />,
    color: "from-red-600/20",
  },
  {
    id: "sci-fi",
    fa: "علمی تخیلی",
    en: "Sci-Fi",
    icon: <PsychologyIcon fontSize="inherit" />,
    color: "from-purple-500/20",
  },
  {
    id: "anime",
    fa: "انیمه",
    en: "Anime",
    icon: <AnimationIcon fontSize="inherit" />,
    color: "from-indigo-500/20",
  },
  {
    id: "animation",
    fa: "انیمیشن",
    en: "Animation",
    icon: <ChildCareIcon fontSize="inherit" />,
    color: "from-green-500/20",
  },
  {
    id: "sport",
    fa: "ورزشی",
    en: "Sport",
    icon: <SportsScoreIcon fontSize="inherit" />,
    color: "from-emerald-500/20",
  },
  {
    id: "biography",
    fa: "زندگینامه",
    en: "Biography",
    icon: <HistoryEduIcon fontSize="inherit" />,
    color: "from-stone-400/20",
  },
  {
    id: "documentary",
    fa: "مستند",
    en: "Documentary",
    icon: <MovieIcon fontSize="inherit" />,
    color: "from-cyan-500/20",
  },
];

export default function CategoriesPage() {
  const [activeTab, setActiveTab] = useState<"movies" | "series">("movies");
  const label = activeTab === "movies" ? "فیلم" : "سریال";

  return (
    <main className="min-h-screen flex flex-col items-center">
      <Navbar variant="return" />

      <section className="page-shell">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <SectionTitle as="h1">دسته‌بندی‌ها</SectionTitle>

          <div className="card flex p-1.5 w-full md:w-72">
            {(["movies", "series"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                aria-pressed={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 rounded-2xl py-3 text-base font-black ${
                  activeTab === tab ? "bg-blue-bold" : "text-text-primary/60"
                }`}
              >
                {tab === "movies" ? "فیلم" : "سریال"}
              </button>
            ))}
          </div>
        </motion.div>

        <div key={activeTab} className="flex flex-col gap-5">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <Link
              href={`/categories/imdb-top-250-${activeTab}`}
              className="card flex items-center justify-between gap-4 border-2 border-yellow-400/60 p-5 md:p-8"
            >
              <div className="flex gap-1  text-xl font-bold items-center justify-center text-yellow-400">
                <StarIcon
                  sx={{ fontSize: { xs: 26, md: 32 } }}
                  className="text-yellow-400"
                />
                <span>۲۵۰ {label} برتر IMDB</span>
              </div>
              <div>
                <ArrowBackIcon className="text-yellow-400" />
              </div>
            </Link>
          </motion.div>

          <motion.div
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="tile-grid lg:grid-cols-5"
          >
            {categories.map((c) => (
              <motion.div key={c.id} variants={reveal}>
                <Tile
                  title={c.fa}
                  subtitle={c.en}
                  icon={c.icon}
                  href={`/categories/${activeTab}/${c.id}`}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <SiteMap />
      <Footer />
    </main>
  );
}
