"use client";

import { useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import Button from "@/components/Button";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import EditIcon from "@mui/icons-material/Edit";
import LogoutIcon from "@mui/icons-material/Logout";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import PersonIcon from "@mui/icons-material/Person";
import Footer from "@/components/Footer";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import Navbar from "@/components/Navbar";
import SiteMap from "@/components/SiteMap";
import SectionTitle from "@/components/SectionTitle";
import Tile from "@/components/Tile";

import { motion, type Variants } from "framer-motion";

const reveal: Variants = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

export default function ProfilePage() {
  const [daysLeft] = useState(18);
  const [showPassword, setShowPassword] = useState(false);
  const totalDays = 30;
  const percentage = (daysLeft / totalDays) * 100;
  const circumference = 2 * Math.PI * 65;

  return (
    <main className="min-h-screen flex flex-col items-center">
      <Navbar variant="return" />

      <section className="page-shell">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="card w-full p-5 md:p-10"
        >
          <SectionTitle>اطلاعات کاربری</SectionTitle>

          <div className="mt-6 md:mt-8 flex flex-col lg:flex-row gap-6 lg:gap-8">
            <aside className="flex flex-col items-center justify-center gap-4 rounded-3xl bg-bg-dark/50 p-6 lg:w-72 lg:shrink-0">
              <div className="relative">
                <div className="flex w-28 h-28 lg:w-40 lg:h-40 items-center justify-center rounded-full border-2 border-blue-bold/50 bg-blue-bold/10">
                  <AccountCircleIcon
                    sx={{ fontSize: { xs: 80, lg: 110 } }}
                    className="text-blue-bold"
                  />
                </div>
                <button
                  type="button"
                  aria-label="تغییر تصویر پروفایل"
                  onClick={() => console.log("Edit Image")}
                  className="absolute bottom-0 right-0 lg:bottom-2 lg:right-2 flex w-10 h-10 items-center justify-center rounded-full border-4 border-bg-dark bg-blue-bold active:scale-95"
                >
                  <EditIcon sx={{ fontSize: 18 }} />
                </button>
              </div>
              <div className="flex flex-col items-center gap-1" dir="ltr">
                <p className="text-xl lg:text-2xl font-black">username</p>
                <p className="text-sm text-text-secondary">09123456789</p>
              </div>
            </aside>

            <div className="flex-1 min-w-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  {
                    id: "username",
                    label: "نام کاربری",
                    icon: <PersonIcon />,
                    type: "text",
                    value: "username",
                  },
                  {
                    id: "phone",
                    label: "شماره موبایل",
                    icon: <PhoneIphoneIcon />,
                    type: "tel",
                    value: "09123456789",
                  },
                  { id: "password", label: "رمز عبور جدید", type: "password" },
                  { id: "confirm", label: "تکرار رمز عبور", type: "password" },
                ].map((field) => (
                  <div key={field.id} className="flex flex-col gap-2">
                    <label
                      htmlFor={field.id}
                      className="text-sm md:text-base font-bold"
                    >
                      {field.label}
                    </label>
                    <div className="relative">
                      <input
                        id={field.id}
                        type={
                          field.type === "password" && showPassword
                            ? "text"
                            : field.type
                        }
                        defaultValue={field.value}
                        placeholder={
                          field.type === "password" ? "••••••••" : undefined
                        }
                        className="field"
                      />
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 flex text-text-secondary">
                        {field.type === "password" ? (
                          <button
                            type="button"
                            aria-label="نمایش رمز عبور"
                            onClick={() => setShowPassword(!showPassword)}
                            className="flex"
                          >
                            {showPassword ? (
                              <VisibilityOffIcon fontSize="small" />
                            ) : (
                              <VisibilityIcon fontSize="small" />
                            )}
                          </button>
                        ) : (
                          field.icon
                        )}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <p className="text-sm leading-6 text-text-secondary">
                  برای تغییر رمز عبور هر دو فیلد را پر کنید، در غیر این صورت
                  خالی بگذارید.
                </p>
                <Button
                  variant="blue"
                  text="ذخیره تغییرات"
                  className="w-full md:w-56 shrink-0 min-h-12"
                  onClick={() => console.log("Save Changes")}
                />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="card w-full p-5 md:p-10 flex flex-col lg:flex-row items-center gap-10"
        >
          <div className="relative flex items-center justify-center w-36 h-36 md:w-40 md:h-40">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="65"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-text-primary/5"
              />
              <circle
                cx="50%"
                cy="50%"
                r="65"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={
                  circumference - (percentage / 100) * circumference
                }
                strokeLinecap="round"
                className="text-blue-bold transition-all duration-1000"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-black leading-none">
                {daysLeft}
              </span>
              <span className="text-xs font-bold mt-1">روز مانده</span>
            </div>
          </div>

          <div className="flex-1 space-y-2 text-center lg:text-right">
            <h3 className="text-2xl md:text-3xl font-black text-blue-bold leading-tight">
              اشتراک یک ماهه
            </h3>
            <p className="text-base font-bold">
              پایان اعتبار: ۲۲ اردیبهشت ۱۴۰۵
            </p>
          </div>

          <Button
            variant="white"
            text="تمدید اشتراک"
            icon={<AccountBalanceWalletIcon className="text-lg! md:text-xl!" />}
            className="w-full lg:w-auto min-h-14"
          />
        </motion.div>

        <motion.div
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="tile-grid md:grid-cols-3 lg:grid-cols-3"
        >
          {[
            {
              title: "ذخیره شده‌ها",
              href: "/profile/bookmarks",
              icon: <VisibilityIcon fontSize="inherit" />,
              className: "",
            },
            {
              title: "کامنت‌های من",
              href: "/profile/comments",
              icon: <EditIcon fontSize="inherit" />,
              className: "",
            },
            {
              title: "تیکت‌های من",
              href: "/profile/tickets",
              icon: <ConfirmationNumberIcon fontSize="inherit" />,
              className: "col-span-2 sm:col-span-1",
            },
          ].map((item) => (
            <motion.div
              key={item.href}
              variants={reveal}
              className={item.className}
            >
              <Tile title={item.title} href={item.href} icon={item.icon} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <Button
            variant="red"
            text="خروج از حساب"
            icon={<LogoutIcon />}
            onClick={() => console.log("Logout Logic")}
          />
        </motion.div>
      </section>

      <SiteMap />
      <Footer />
    </main>
  );
}
