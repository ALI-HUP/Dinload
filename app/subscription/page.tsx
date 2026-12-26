"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteMap from "@/components/SiteMap";
import SectionTitle from "@/components/SectionTitle";
import Tile from "@/components/Tile";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import BoltIcon from '@mui/icons-material/Bolt';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';

const plans = [
  { id: "1-month", title: "اشتراک ۱ ماهه", price: "۱۰۰,۰۰۰", Icon: CalendarMonthIcon },
  { id: "3-month", title: "اشتراک ۳ ماهه", price: "۳۰۰,۰۰۰", Icon: BoltIcon },
  { id: "6-month", title: "اشتراک ۶ ماهه", price: "۵۵۰,۰۰۰", Icon: AutoAwesomeIcon },
  { id: "1-year", title: "اشتراک ۱ ساله", price: "۱,۰۰۰,۰۰۰", Icon: WorkspacePremiumIcon, best: true },
];

export default function SubscriptionPage() {
  return (
    <main className="min-h-screen flex flex-col items-center">
      <Navbar variant="return" />
      <section className="page-shell">
        <SectionTitle as="h1">خرید اشتراک</SectionTitle>
        <div className="flex flex-col gap-4 text-base md:text-lg font-bold leading-8">
          <p className="rounded-2xl border border-blue-bold/30 bg-blue-bold/10 p-4">تماشای آنلاین نیازی به اشتراک ندارد و <span className="text-blue-bold">رایگان</span> است.</p>
          <p className="text-text-primary/70">برای حمایت از ما و دسترسی به لینک‌های دانلود پرسرعت، یکی از پلن‌های زیر را انتخاب کنید:</p>
        </div>
        <div className="tile-grid">
          {plans.map(({ id, title, price, Icon, best }) => (
            <Tile key={id} title={title} icon={<Icon fontSize="inherit" />} highlight={best} badge={best ? "بهترین قیمت" : undefined}
              subtitle={<><b className="text-xl md:text-3xl text-text-primary">{price}</b> تومان</>} />
          ))}
        </div>
      </section>
      <SiteMap />
      <Footer />
    </main>
  );
}
