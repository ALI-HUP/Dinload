"use client";

import React from "react";

interface ButtonProps {
  variant: "white" | "blue" | "transparent";
  text?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

export default function Button({ variant, text, onClick, icon, className = "" }: ButtonProps) {
  const baseStyles = "flex items-center justify-center gap-2 min-h-11 rounded-2xl px-5 py-2.5 md:px-7 text-sm md:text-base font-bold whitespace-nowrap shadow-lg transition-all active:scale-95";
  
  const variants = {
    white: "bg-text-primary text-bg-dark hover:bg-white",
    blue: "bg-blue-bold text-text-primary hover:shadow-[0_0_20px_rgba(2,132,199,0.4)]",
    transparent: "bg-bg-light/40 backdrop-blur-xl border border-text-primary/10 text-text-primary hover:bg-bg-light active:scale-90",
  };

  return (
    <button type="button" onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {icon}
      {text && <span>{text}</span>}
    </button>
  );
}