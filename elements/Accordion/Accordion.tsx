"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface AccordionItem {
  title: string;
  content: string;
}

const items: AccordionItem[] = [
  {
    title: "مراحل طراحی وب سایت چیست؟",
    content:
      "برای طراحی وب سایت، ابتدا باید نیازهای خود را مشخص کنید و سپس با تیم ما در میان بگذارید.",
  },
  {
    title: "مراحل طراحی وب سایت چیست؟",
    content:
      "پس از مشخص کردن نیازها، تیم طراحی ما شروع به آماده سازی طرح اولیه می‌کند.",
  },
  {
    title: "مراحل طراحی وب سایت چیست؟",
    content: "تست و بهینه‌سازی نهایی سایت قبل از ارائه به شما انجام می‌شود.",
  },
  {
    title: "مراحل طراحی وب سایت چیست؟",
    content: "تست و بهینه‌سازی نهایی سایت قبل از ارائه به شما انجام می‌شود.",
  },
  {
    title: "مراحل طراحی وب سایت چیست؟",
    content: "تست و بهینه‌سازی نهایی سایت قبل از ارائه به شما انجام می‌شود.",
  },
];

const AccordionComponent = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-[800px] w-full mx-auto">
      {items.map((item, index) => (
        <div
          key={index}
          className="mb-4 border border-gray-200 rounded-lg overflow-hidden"
        >
          <button
            onClick={() => toggle(index)}
            className="flex justify-between items-center w-full px-6 py-4 bg-white hover:bg-gray-50 font-semibold text-lg"
          >
            <span>{item.title}</span>
            <span className="text-xl">
              {openIndex === index ? (
                <Image src="/xbox-x.svg" alt="Expand" width={24} height={24} />
              ) : (
                <Image
                  src="/add-circle.svg"
                  alt="Expand"
                  width={24}
                  height={24}
                />
              )}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {openIndex === index && (
              <motion.div
                key="content"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="px-6 overflow-hidden bg-gray-50"
              >
                <div className="py-4">{item.content}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

export default AccordionComponent;
