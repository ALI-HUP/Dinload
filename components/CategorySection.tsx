"use client";

import { motion, type Variants } from "framer-motion";
import Button from "@/components/Button";
import MovieCard from "./MovieCard";
import SectionTitle from "./SectionTitle";

interface CategoryProps {
  title: string;
  items: {
    title: string;
    image: string;
    year: string;
    genre: string;
    score?: string;
  }[];
}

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

export default function CategorySection({ title, items }: CategoryProps) {
  return (
    <section className="w-full max-w-400 mx-auto px-4 sm:px-8 lg:px-12 py-6 md:py-10">
      <div className="flex items-center justify-between gap-3 mb-4 md:mb-7">
        <SectionTitle>{title}</SectionTitle>
        <Button variant="white" text="مشاهده همه" className="shrink-0" />
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 scroll-px-4 py-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 sm:scroll-px-8 sm:gap-4 md:mx-0 md:px-0 md:grid md:grid-cols-4 md:gap-x-5 md:gap-y-8 md:overflow-visible lg:grid-cols-5 xl:grid-cols-6"
      >
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            variants={reveal}
            className="w-[42vw] max-w-52 shrink-0 snap-start sm:w-48 md:w-auto md:max-w-none"
          >
            <MovieCard {...item} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
