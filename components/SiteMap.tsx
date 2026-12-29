"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Logo from "@/public/logo/dinisir-head.jpg";
import TelegramIcon from "@mui/icons-material/Telegram";
import InstagramIcon from "@mui/icons-material/Instagram";
import EmailIcon from "@mui/icons-material/Email";

export default function SiteMap(_props: { wide?: boolean }) {
  return (
    <section className="mt-auto w-full bg-bg-light/50 py-10 pb-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 flex flex-col lg:flex-row items-center lg:justify-around gap-8 lg:gap-4">
        <div className="flex items-center justify-center gap-2">
          <div className="relative overflow-hidden rounded-lg shadow-md shrink-0">
            <Image src={Logo} alt="logo" className="w-11 h-11 object-cover" />
          </div>
          <div className="flex flex-col">
            <p className="md:text-xl text-lg font-black text-blue-bold leading-tight">
              DINLOAD
            </p>
            <p className="md:text-sm text-xs font-bold text-text-secondary leading-tight">
              مرجع دانلود به‌روزترین فیلم‌ها و سریال‌ها
            </p>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
          className="flex items-center justify-center gap-4"
        >
          {[TelegramIcon, InstagramIcon, EmailIcon].map((Icon, index) => (
            <motion.a
              key={index}
              href="#"
              variants={{
                hidden: { opacity: 0, y: -12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.3,
                    ease: "easeOut",
                  },
                },
              }}
              className="w-11 h-11 flex items-center justify-center rounded-xl bg-text-primary/5 text-text-primary/60 hover:text-blue-bold hover:bg-blue-bold/10 transition-all active:scale-90"
            >
              <Icon sx={{ fontSize: 20 }} />
            </motion.a>
          ))}
        </motion.div>

        <div className="flex items-center justify-center gap-6">
          <Link
            href="/faq"
            className="text-sm hover:underline font-bold text-text-primary/60 hover:text-blue-bold transition-colors whitespace-nowrap"
          >
            سوالات متداول
          </Link>
          <Link
            href="/rules"
            className="text-sm hover:underline font-bold text-text-primary/60 hover:text-blue-bold transition-colors whitespace-nowrap"
          >
            قوانین
          </Link>
          <Link
            href="/report"
            className="text-sm hover:underline font-bold text-text-primary/60 hover:text-blue-bold transition-colors whitespace-nowrap"
          >
            گزارش خرابی لینک
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-5xl px-4 sm:px-8">
        <p className="border-t border-text-primary/20 pt-5 text-center text-xs sm:text-sm text-text-secondary">
          تمامی حقوق این سایت متعلق به دینلود می‌باشد. ©
        </p>
      </div>
    </section>
  );
}
