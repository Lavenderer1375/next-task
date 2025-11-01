"use client";

import AccordionComponent from "@/elements/Accordion/Accordion";
import { motion } from "framer-motion";

const Faq = () => {
  return (
    <motion.div
      className="bg-[#FCFCFC] text-black flex items-center justify-center p-10"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <motion.section
        className="bg-white p-10 rounded-2xl shadow-md max-w-[1200px] w-full flex flex-col lg:flex-row justify-between gap-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <motion.section
          className="mb-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          <motion.h1
            className="text-3xl font-bold mb-2"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            FAQ
          </motion.h1>
          <motion.h2
            className="text-xl font-semibold mb-2"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            سوالات متداولی که از ما می‌پرسید
          </motion.h2>
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            سوالات متداولی که ممکن است نیاز شما نیز باشند در اینجا پاسخ داده
            شده‌اند:
          </motion.p>
        </motion.section>

        <motion.section
          className="w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <AccordionComponent />
        </motion.section>
      </motion.section>
    </motion.div>
  );
};

export default Faq;
