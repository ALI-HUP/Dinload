"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteMap from "@/components/SiteMap";
import SectionTitle from "@/components/SectionTitle";
import Tile from "@/components/Tile";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import BoltIcon from "@mui/icons-material/Bolt";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";

const plans = [
  {
    id: "1-month",
    title: "اشتراک ۱ ماهه",
    price: "۱۲۰,۰۰۰",
    Icon: CalendarMonthIcon,
  },
  { id: "3-month", title: "اشتراک ۳ ماهه", price: "۳۳۰,۰۰۰", Icon: BoltIcon },
  {
    id: "6-month",
    title: "اشتراک ۶ ماهه",
    price: "۶۵۰,۰۰۰",
    Icon: AutoAwesomeIcon,
  },
  {
    id: "1-year",
    title: "اشتراک ۱ ساله",
    price: "۱,۱۰۰,۰۰۰",
    Icon: WorkspacePremiumIcon,
    best: true,
  },
];

export default function SubscriptionPage() {
  return (
    <main className="min-h-screen flex flex-col items-center">
      <Navbar variant="return" />

      <section className="page-shell">
        <SectionTitle as="h1">خرید اشتراک</SectionTitle>

        <div className="rounded-2xl border border-blue-bold/30 bg-blue-bold/10 p-4 text-base md:text-lg font-bold leading-8">
          <p>
            در دینلود، تماشای آنلاین و دانلود تمام فیلم‌ها و سریال‌ها کاملاً
            <span className="text-blue-bold"> رایگان </span> است.
          </p>
        </div>

        <div className="relative mt-8">
          <div className="tile-grid pointer-events-none select-none opacity-50 blur-[2px]">
            {plans.map(({ id, title, price, Icon, best }) => (
              <Tile
                key={id}
                title={title}
                icon={<Icon fontSize="inherit" />}
                highlight={best}
                badge={best ? "بهترین قیمت" : undefined}
                subtitle={
                  <>
                    <b className="text-xl md:text-3xl text-text-primary">
                      {price}
                    </b>
                    <span className="text-text-secondary px-0.5"> تومان</span>
                  </>
                }
              />
            ))}
          </div>

          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div className="rounded-2xl border border-text-secondary/20 bg-bg-primary/85 backdrop-blur-md px-5 py-4 text-center shadow-xl">
              <p className="text-base md:text-lg font-black text-text-primary">
                اشتراک‌ها فعلاً غیرفعال هستند!!
              </p>
              <p className="text-sm text-text-secondary mt-1">
                برای تماشای آنلاین و دانلود نیازی به خرید اشتراک ندارید.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteMap />
      <Footer />
    </main>
  );
}
