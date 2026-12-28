"use client";

import React from "react";

interface BadgeProps {
  variant: "blue" | "yellow" | "white";
  children: React.ReactNode;
  className?: string;
}

export default function Badge({
  variant,
  children,
  className = "",
}: BadgeProps) {
  const styles = {
    blue: "bg-blue-bold/25 text-blue-bold border-blue-bold",
    yellow: "bg-yellow-400/25 text-yellow-400 border-yellow-400",
    white: "bg-text-primary/25 text-text-primary border-text-primary",
  };

  return (
    <span
      className={`
        rounded-lg border font-bold
        flex items-center justify-center
        text-sm md:text-base px-2 py-1
        ${styles[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
