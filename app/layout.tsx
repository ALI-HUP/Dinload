import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import ServiceWorker from "@/components/ServiceWorker";
import "./globals.css";

const vazir = localFont({
  src: "../public/fonts/Vazirmatn.woff2",
  variable: "--font-vazir",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Dinload",
  description: "Movie and series download website",
  applicationName: "Dinload",
  appleWebApp: { capable: true, title: "Dinload", statusBarStyle: "default" },
  icons: { apple: "/icons/apple-icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#1E293B",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body>
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
