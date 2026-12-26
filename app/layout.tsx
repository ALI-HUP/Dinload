import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const vazir = localFont({
  src: "../public/fonts/Vazirmatn.woff2",
  variable: "--font-vazir",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Dinload",
  description: "Movie and series download website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body>{children}</body>
    </html>
  );
}
