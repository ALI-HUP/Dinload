"use client";

import React from "react";

interface ButtonProps {
  variant: "white" | "blue" | "transparent" | "red";
  text?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

export default function Button({
  variant,
  text,
  onClick,
  icon,
  className = "",
}: ButtonProps) {
  const baseStyles =
    "flex items-center justify-center gap-2 px-5 py-2.5 md:px-7 font-bold whitespace-nowrap transition-all active:scale-95";

  const variants = {
    white:
      "min-h-11 rounded-2xl text-sm md:text-base shadow-lg bg-text-primary text-bg-dark hover:bg-white",
    blue: "min-h-11 rounded-2xl text-sm md:text-base shadow-lg bg-blue-bold text-text-primary hover:shadow-[0_0_20px_rgba(2,132,199,0.4)]",
    transparent:
      "min-h-11 rounded-2xl text-sm md:text-base shadow-lg bg-bg-light/40 backdrop-blur-xl border border-text-primary/10 text-text-primary hover:bg-bg-light active:scale-90",
    red: "w-full min-h-12 md:min-h-16 rounded-2xl md:rounded-3xl text-base md:text-lg border border-red-500/30 bg-red-500/10 text-red-500 hover:bg-red-500/20",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {icon}
      {text && <span>{text}</span>}
    </button>
  );
}
