"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import { items } from "./CardItems";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

const ObstaclesCarousel = () => {
  return (
    <section className="w-full mx-auto py-12 px-4 sm:px-6 md:px-10 bg-linear-to-b from-[#43217C] to-[#7A3DE2]">
      {/* Title */}
      <motion.h2
        className="text-center text-xl sm:text-2xl md:text-3xl font-bold mb-10 text-white leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        موانع رایج در دریافت خدمات تولید محتوا برای کسب‌وکارها
      </motion.h2>

      {/* Swiper */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={4}
          spaceBetween={5}
          navigation
          autoplay={{
            delay: 2000,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          loop
          breakpoints={{
            0: { slidesPerView: 1 },
            480: { slidesPerView: 1.5 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1440: { slidesPerView: 4 },
          }}
          className="cursor-grab pb-8"
        >
          {items.map((item, index) => (
            <SwiperSlide key={index} className="flex justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white shadow-lg rounded-2xl flex flex-col items-center justify-center sm:p-8 h-52 sm:h-56 w-full max-w-[420px] border border-gray-100 transition-transform"
              >
                <div className="text-[#7A3DE2] mb-4 text-3xl sm:text-4xl">
                  {item.icon}
                </div>
                <h2 className="text-base sm:text-lg font-bold text-center text-black mb-2 leading-snug">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base font-medium text-center text-gray-700 leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </section>
  );
};

export default ObstaclesCarousel;