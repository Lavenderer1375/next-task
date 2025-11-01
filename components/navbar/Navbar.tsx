"use client";

import Image from "next/image";
import { FC, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/elements/Button/Button";

const Navbar: FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm px-6 md:px-10 py-4 font-iranianSans font-medium text-sm">
      <div className="flex items-center justify-between">
        <section className="flex items-center">
          <Button
            variant="icon"
            className="block lg:hidden ml-5"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </Button>
          <Image
            src="/logo.svg"
            loading="eager"
            alt="logo"
            width={102}
            height={40}
          />
        </section>

        <section className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[#A0A0A0]">
            <li className="cursor-pointer hover:text-black transition-colors">
              طراحی سایت
            </li>
            <li className="cursor-pointer hover:text-black transition-colors">
              خانه
            </li>
            <li className="cursor-pointer text-black font-bold transition-colors">
              کمپین‌های بازاریابی و تبلیغاتی
            </li>
            <li className="cursor-pointer hover:text-black transition-colors">
              اتوماسیون و بازاریابی
            </li>
            <li className="cursor-pointer hover:text-black transition-colors">
              تولید محتوا
            </li>
            <li className="cursor-pointer hover:text-black transition-colors">
              سئو
            </li>
            <li className="cursor-pointer hover:text-black transition-colors">
              تماس با ما
            </li>
          </ul>
        </section>

        <section className="flex items-center gap-3">
          <Image src="/person-btn.svg" alt="person" width={36} height={36} />
          <Image src="/search-btn.svg" alt="search" width={36} height={36} />
        </section>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden mt-4 overflow-hidden"
          >
            <ul className="flex flex-col items-start gap-4 text-[#6B6B6B] text-base py-4 border-t border-gray-200">
              <li className="cursor-pointer hover:text-black transition-colors w-full text-right">
                طراحی سایت
              </li>
              <li className="cursor-pointer hover:text-black transition-colors w-full text-right">
                خانه
              </li>
              <li className="cursor-pointer text-black font-bold transition-colors w-full text-right">
                کمپین‌های بازاریابی و تبلیغاتی
              </li>
              <li className="cursor-pointer hover:text-black transition-colors w-full text-right">
                اتوماسیون و بازاریابی
              </li>
              <li className="cursor-pointer hover:text-black transition-colors w-full text-right">
                تولید محتوا
              </li>
              <li className="cursor-pointer hover:text-black transition-colors w-full text-right">
                سئو
              </li>
              <li className="cursor-pointer hover:text-black transition-colors w-full text-right">
                تماس با ما
              </li>
            </ul>
          </motion.section>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
