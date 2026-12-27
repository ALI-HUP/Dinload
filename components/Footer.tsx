"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";

const menuLinks = [
  { href: "/categories", label: "دسته‌بندی‌ها" },
  { href: "/subscription", label: "اشتراک" },
  { href: "/contact", label: "راه ارتباطی" },
];

export default function Footer() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const inputRef = useRef<HTMLInputElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const isOverlayOpen = isSearchOpen || isMenuOpen;

  useEffect(() => {
    if (!inputRef.current) return;
    const el = inputRef.current;
    el.scrollTo({ left: el.scrollWidth, behavior: "auto" });
  }, [query]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        menuRef.current?.contains(target) ||
        menuButtonRef.current?.contains(target)
      )
        return;
      setIsMenuOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutside);
    return () => document.removeEventListener("pointerdown", closeOnOutside);
  }, [isMenuOpen]);

  return (
    <>
      <div
        className="
          fixed bottom-5 m-auto left-0 right-0
          w-[85%] sm:w-[85%] md:w-[75%] lg:w-[65%] xl:w-[50%]
          max-w-5xl shadow-2xl z-50
        "
      >
        <div className="bg-bg-dark rounded-full flex items-center justify-around border border-text-secondary/30 relative overflow-hidden">
          <div
            className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
              isSearchOpen ? "opacity-0" : "opacity-100"
            }`}
          >
            <div
              className="absolute top-1/2 -translate-y-1/2 h-5 w-px bg-text-secondary"
              style={{ left: "25%" }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 h-5 w-px bg-text-secondary"
              style={{ left: "50%" }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 h-5 w-px bg-text-secondary"
              style={{ left: "75%" }}
            />
          </div>

          <div
            className="absolute z-30 w-[25%] transition-all duration-400 ease-in-out flex items-center justify-center"
            style={{ right: isSearchOpen ? "0%" : "25%" }}
          >
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                setIsSearchOpen(true);
              }}
              className="w-full flex items-center justify-center p-3 rounded-full active:scale-120 transition outline-none! [-webkit-tap-highlight-color:transparent]"
            >
              <SearchIcon fontSize="medium" />
            </button>
          </div>

          <Link
            href="/"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className={`outline-none! [-webkit-tap-highlight-color:transparent] w-1/4 flex items-center justify-center p-3 active:scale-120 rounded-full transition duration-200 ${
              isSearchOpen
                ? "opacity-0 scale-50 pointer-events-none"
                : "opacity-100"
            }`}
          >
            <HomeIcon fontSize="medium" />
          </Link>

          <div className="w-1/4 flex justify-center p-3 invisible">
            <SearchIcon fontSize="medium" />
          </div>

          <Link
            href="/profile"
            onClick={(e) => {
              if (window.location.pathname === "/profile") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className={`outline-none! [-webkit-tap-highlight-color:transparent] w-1/4 flex items-center justify-center p-3 active:scale-120 rounded-full transition duration-200 ${
              isSearchOpen
                ? "opacity-0 scale-50 pointer-events-none"
                : "opacity-100"
            }`}
          >
            <PersonIcon fontSize="medium" />
          </Link>

          <div className="w-1/4 self-stretch flex items-center justify-center relative z-50 pointer-events-none">
            <span className="absolute inset-y-0 left-1/2 w-12 -translate-x-1/2 backdrop-blur-md" />
            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => {
                if (isSearchOpen) {
                  setIsSearchOpen(false);
                } else if (isMenuOpen) {
                  setIsMenuOpen(false);
                } else {
                  setIsMenuOpen(true);
                }
              }}
              className={`pointer-events-auto relative h-full flex items-center active:scale-120 justify-center p-3 rounded-full transition outline-none! [-webkit-tap-highlight-color:transparent] ${
                isSearchOpen ? "w-12" : "w-full"
              }`}
            >
              <div className="relative w-6 h-6 flex items-center justify-center">
                <span
                  className={`absolute h-0.5 w-5 bg-text-primary rounded transition-all duration-300 ease-in-out
                    ${isOverlayOpen ? "rotate-45 translate-y-0" : "-translate-y-1.5"}
                  `}
                />

                <span
                  className={`absolute h-0.5 w-5 bg-text-primary rounded transition-all duration-300 ease-in-out
                    ${isOverlayOpen ? "opacity-0" : "opacity-100"}
                  `}
                />

                <span
                  className={`absolute h-0.5 w-5 bg-text-primary rounded transition-all duration-300 ease-in-out
                    ${isOverlayOpen ? "-rotate-45 translate-y-0" : "translate-y-1.5"}
                  `}
                />
              </div>
            </button>
          </div>

          <div
            className={`absolute transition-all duration-400 ease-in-out flex items-center ${
              isSearchOpen
                ? "opacity-100 translate-x-0 w-[70%] sm:w-[60%] md:w-[50%]"
                : "opacity-0 translate-x-10 pointer-events-none"
            }`}
            style={{ right: "25%", height: "100%" }}
          >
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus={isSearchOpen}
              dir="auto"
              placeholder="...جستجو فیلم یا سریال"
              className="
                w-full bg-transparent outline-none text-text-primary placeholder:text-text-primary/50
                px-2 sm:px-3 md:px-4
                text-sm sm:text-base md:text-lg
                leading-tight
                min-w-0
                text-right
              "
            />
          </div>
        </div>
      </div>

      <div
        ref={menuRef}
        aria-hidden={!isMenuOpen}
        className={`fixed left-1/2 -translate-x-1/2 bottom-20 h-12 w-[85%] md:w-[75%] lg:w-[65%] xl:w-[50%] max-w-5xl z-40 pointer-events-none`}
      >
        <div
          className={`relative h-full w-full transition-[translate,opacity] duration-150 ease-out ${
            isMenuOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-14 opacity-0"
          }`}
          style={{ transitionDelay: isMenuOpen ? "0ms" : "250ms" }}
        >
          <div
            className="absolute inset-y-0 rounded-full bg-bg-dark border border-text-secondary/30 shadow-2xl transition-[left,right] duration-300 ease-out"
            style={{
              left: isMenuOpen ? "0px" : "calc(12.5% - 24px)",
              right: isMenuOpen ? "0px" : "calc(87.5% - 24px)",
              transitionDelay: isMenuOpen ? "150ms" : "0ms",
            }}
          />

          <div
            className={`relative flex h-full items-center text-text-primary ${isMenuOpen ? "pointer-events-auto" : ""}`}
          >
            <div
              className={`absolute inset-0 pointer-events-none transition-opacity duration-100 ${isMenuOpen ? "opacity-100" : "opacity-0"}`}
              style={{ transitionDelay: isMenuOpen ? "300ms" : "0ms" }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 h-5 w-px bg-text-secondary left-1/3" />
              <div className="absolute top-1/2 -translate-y-1/2 h-5 w-px bg-text-secondary left-2/3" />
            </div>

            {menuLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => setIsMenuOpen(false)}
                className={`w-1/3 text-center py-3 text-sm md:text-base whitespace-nowrap outline-none! [-webkit-tap-highlight-color:transparent] transition-opacity duration-100 ${
                  isMenuOpen ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  transitionDelay: isMenuOpen
                    ? `${220 + (menuLinks.length - 1 - i) * 40}ms`
                    : "0ms",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// w-[85%] → موبایل کوچک
// sm:w-[85%] → موبایل بزرگ
// md:w-[75%] → تبلت
// lg:w-[65%] → لپتاپ
// xl:w-[50%] → دسکتاپ و تلویزیون
// max-w-5xl → جلوگیری از کشیدگی بد
