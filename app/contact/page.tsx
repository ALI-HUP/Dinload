import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteMap from "@/components/SiteMap";
import SectionTitle from "@/components/SectionTitle";
import Tile from "@/components/Tile";
import TelegramIcon from '@mui/icons-material/Telegram';
import InstagramIcon from '@mui/icons-material/Instagram';
import EmailIcon from '@mui/icons-material/Email';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';

const contactMethods = [
  { 
    id: "instagram",
    fa: "اینستاگرام",
    en: "Instagram",
    value: "dinload.official",
    link: "https://instagram.com/...",
    icon: <InstagramIcon fontSize="inherit" />,
    color: "from-pink-500/20"
  },
  { 
    id: "telegram",
    fa: "تلگرام",
    en: "Telegram",
    value: "@dinload_admin",
    link: "https://t.me/...",
    icon: <TelegramIcon fontSize="inherit" />,
    color: "from-sky-500/20"
  },
  { 
    id: "email",
    fa: "ایمیل",
    en: "Email Address",
    value: "info@dinload.com",
    link: "mailto:info@dinload.com",
    icon: <EmailIcon fontSize="inherit" />,
    color: "from-red-500/20"
  },
  { 
    id: "ticket",
    fa: "ثبت تیکت",
    en: "Support Ticket",
    value: "پاسخگویی سریع",
    link: "/profile/tickets",
    icon: <ConfirmationNumberIcon fontSize="inherit" />,
    color: "from-emerald-500/20"
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col items-center">
      <Navbar variant="return" />
      <section className="page-shell">
        <SectionTitle as="h1">راه ارتباطی</SectionTitle>
        <div className="tile-grid">
          {contactMethods.map((m) => (
            <Tile key={m.id} title={m.fa} icon={m.icon} href={m.link} subtitle={<bdi className="break-all">{m.value}</bdi>} />
          ))}
        </div>
      </section>
      <SiteMap />
      <Footer />
    </main>
  );
}
