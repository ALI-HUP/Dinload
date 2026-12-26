import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazir = Vazirmatn({ subsets: ["arabic", "latin"], variable: "--font-vazir" });


export const metadata: Metadata = {
  title: "Dinload",
  description: "Movie and series download website",
};

export default function RootLayout({children,}: {children: React.ReactNode;}) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}
