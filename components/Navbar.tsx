"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/logo/dinisir-head.jpg";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import NotificationsIcon from "@mui/icons-material/Notifications";

interface NavbarProps {
  variant: "home" | "return";
  notificationCount?: number;
}

export default function Navbar({
  variant,
  notificationCount = 2,
}: NavbarProps) {
  const [showNotifs, setShowNotifs] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowNotifs(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const renderLeftSection = () => {
    switch (variant) {
      case "home":
        return null;

      case "return":
        return (
          <Link
            href="/"
            className="flex items-center gap-2 h-10 md:h-12 px-3 md:px-5 rounded-full bg-text-primary/10 border border-text-primary/30 hover:bg-text-primary/30 transition-all active:scale-95"
          >
            <p className="text-sm lg:text-base font-bold whitespace-nowrap">
              بازگشت
            </p>
            <ArrowBackIcon sx={{ fontSize: { xs: 18, md: 24 } }} />
          </Link>
        );
    }
  };

  return (
    <nav className="relative z-50 w-full max-w-400 mx-auto flex justify-between items-center px-4 py-5 sm:px-8 lg:px-12">
      <Link
        href="/"
        className="flex items-center gap-2 group"
        onClick={(e) => {
          if (window.location.pathname === "/") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      >
        <div className="relative overflow-hidden rounded-xl shadow-lg transition-transform group-hover:scale-105">
          <Image
            src={Logo}
            alt="logo"
            className="w-9 h-9 md:w-11 md:h-11 object-cover"
          />
        </div>

        <p className="text-lg md:text-2xl font-black text-blue-bold tracking-tighter">
          DINLOAD
        </p>
      </Link>

      <div className="flex h-10 md:h-12 items-center gap-3 md:gap-5 relative">
        {variant === "home" && (
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setShowNotifs(!showNotifs)}
              aria-expanded={showNotifs}
              aria-label="اعلان‌ها"
              className="relative flex items-center gap-2 h-10 md:h-12 px-3 md:px-5 rounded-full bg-text-primary/10 border border-text-primary/30 hover:bg-text-primary/30 transition-all active:scale-95"
            >
              <p className="text-sm lg:text-base font-bold whitespace-nowrap">
                اعلان‌ها
              </p>

              <NotificationsIcon sx={{ fontSize: { xs: 18, md: 24 } }} />

              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-black rounded-full flex items-center justify-center">
                  {notificationCount}
                </span>
              )}
            </button>

            <div
              className={`absolute left-0 top-full mt-3 w-[calc(100vw-2rem)] max-w-80 z-50 ${
                showNotifs
                  ? "pointer-events-auto visible"
                  : "pointer-events-none invisible"
              }`}
            >
              <div
                className={`relative overflow-hidden rounded-3xl border border-white/20
                bg-bg-light/70 backdrop-blur-2xl
                shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.15)]
                transition-[opacity,transform] duration-500
                ease-[cubic-bezier(0.16,1,0.3,1)]
                ${
                  showNotifs
                    ? "opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0"
                    : "opacity-0 -translate-x-3 -translate-y-5 scale-90 -rotate-2"
                }`}
              >
                <div className="absolute inset-0 pointer-events-none bg-linear-to-br from-white/15 via-transparent to-white/5" />

                <div className="relative p-5 border-b border-white/10 flex justify-between items-center">
                  <span className="font-black text-sm text-text-primary">
                    اعلان‌ها
                  </span>

                  <NotificationsIcon
                    className="text-text-primary"
                    sx={{ fontSize: 20 }}
                  />
                </div>

                <div className="relative max-h-[min(20rem,45svh)] overflow-y-auto">
                  <div className="p-4 flex justify-between gap-3 border-b border-white/10 hover:bg-white/10 transition-colors">
                    <p className="text-xs font-bold text-text-primary">
                      اشتراک شما با موفقیت فعال شد.
                    </p>
                    <p className="text-xs opacity-40 whitespace-nowrap">
                      ۲ ساعت پیش
                    </p>
                  </div>

                  <div className="p-4 flex justify-between gap-3 hover:bg-white/10 transition-colors">
                    <p className="text-xs font-bold text-text-primary">
                      فیلم جدید "Arcane" اضافه شد!
                    </p>
                    <p className="text-xs opacity-40 whitespace-nowrap">
                      دیروز
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {renderLeftSection()}
      </div>
    </nav>
  );
}
