"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/elements/Button/Button";

const Hero = () => {
  return (
    <motion.div
      className="flex flex-col-reverse lg:flex-row items-center justify-between text-black max-w-7xl mx-auto px-6 py-10 gap-10"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <section className="flex flex-col justify-center items-center lg:items-start w-full lg:w-1/2 text-center lg:text-right">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-5 leading-snug">
          کمپین‌های بازاریابی و تبلیغاتی
        </h1>

        <p className="text-base sm:text-lg font-medium mb-4 text-gray-700 leading-relaxed">
          آیا به دنبال راهی مطمئن برای دیده شدن برندتان هستید؟ مشاوره رایگان ما
          به شما کمک می‌کند تا مسیر موفقیت را پیدا کنید. همین حالا قدم اول را
          بردارید!
        </p>

        <p className="text-sm sm:text-base font-semibold mb-6 text-gray-800">
          جهت دریافت مشاوره رایگان با شماره‌ی زیر تماس بگیرید
        </p>

        <Button variant="primary" className="hover:cursor-pointer">
          دریافت مشاوره
        </Button>
      </section>

      <motion.section
        className="w-full lg:w-1/2 flex justify-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg">
          <Image
            loading="eager"
            src="/heroImage.svg"
            alt="Hero Image"
            width={700}
            height={475}
            className="w-full h-auto object-contain"
            priority
          />
        </div>
      </motion.section>
    </motion.div>
  );
};

export default Hero;
