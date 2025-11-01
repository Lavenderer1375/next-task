"use client";

import { CheckboxGroup } from "@/elements/CheckBoxGroup/CheckBoxGroup";
import { Input } from "@/elements/Input/Input";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

const ConsultForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    phoneNumber: "",
    services: [] as string[],
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
    phoneNumber: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = { name: "", email: "", message: "", phoneNumber: "" };
    if (!formData.name) newErrors.name = "لطفاً نام خود را وارد کنید";
    if (!formData.email) newErrors.email = "ایمیل الزامی است";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "ایمیل وارد شده معتبر نیست";
    if (!formData.message) newErrors.message = "پیام الزامی است";
    if (!formData.phoneNumber) newErrors.phoneNumber = "شماره تماس الزامی است";

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some(Boolean);
    if (hasError) return;

    console.log("Form submitted:", formData);
  };

  return (
    <motion.div
      className="bg-[#F9F9F9] text-black pt-16 sm:pt-20 px-4 sm:px-6 md:px-10"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <motion.section
        className="flex flex-col items-center justify-center pb-10 text-center max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
          فرم دریافت مشاوره
        </h2>
        <p className="text-sm sm:text-base font-semibold text-gray-700 mt-2 leading-relaxed">
          برای ارتقای بیزینس خود به دنبال فرصتی ناب هستید؟ فرم زیر را تکمیل کنید
          تا مشاوران ما به صورت کاملاً رایگان شما را راهنمایی کنند.
        </p>
      </motion.section>

      <motion.form
        onSubmit={handleSubmit}
        className="border border-[#E3E3E3] bg-white rounded-xl p-6 sm:p-10 max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <motion.section
          className="flex flex-col lg:flex-row items-center justify-between gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2, delayChildren: 0.8 },
            },
          }}
        >
          <motion.div
            className="w-full"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Input
              id="name"
              name="name"
              type="text"
              label="نام و نام خانوادگی خود را وارد کنید"
              placeholder="نام و نام خانوادگی"
              value={formData.name}
              onChange={handleChange}
              errorMessage={errors.name}
              icon={
                <Image
                  src="/profile-circle.svg"
                  alt="person"
                  width={24}
                  height={24}
                />
              }
              required
            />
          </motion.div>

          <motion.div
            className="w-full"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Input
              placeholder="مثلا email@mail.com"
              id="email"
              name="email"
              type="email"
              label="آدرس ایمیل خود را وارد کنید"
              value={formData.email}
              onChange={handleChange}
              errorMessage={errors.email}
              icon={<Image src="/sms.svg" alt="sms" width={24} height={24} />}
              required
            />
          </motion.div>

          <motion.div
            className="w-full"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Input
              as="phone"
              id="phoneNumber"
              name="phoneNumber"
              label="شماره تماس خود را وارد کنید"
              placeholder="مثلا 091212345678"
              value={formData.phoneNumber}
              onChange={handleChange}
              errorMessage={errors.phoneNumber}
              icon={
                <Image src="/call.svg" alt="phone" width={24} height={24} />
              }
              required
            />
          </motion.div>
        </motion.section>

        <motion.section
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <CheckboxGroup
            label="نوع سرویس(های) مورد نظر خود را انتخاب کنید."
            name="services"
            options={[
              { label: "خدمات سئو", value: "seo" },
              { label: "طراحی وب سایت", value: "web-design" },
              { label: "اتوماسیون و بازاریابی", value: "automation" },
              { label: "کمپین‌های بازاریابی و تبلیغاتی", value: "campaign" },
              { label: "خدمات تولید محتوا", value: "content" },
            ]}
            selectedValues={formData.services}
            onChange={(selected) =>
              setFormData((prev) => ({ ...prev, services: selected }))
            }
          />
        </motion.section>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <Input
            as="textarea"
            id="message"
            name="message"
            label="در مورد درخواست خود برای ما بنویسید"
            placeholder="توضیحات (اختیاری)"
            value={formData.message}
            onChange={handleChange}
            errorMessage={errors.message}
          />
        </motion.div>

        <motion.div className="flex justify-center">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="mt-8 bg-[#303030] text-white text-sm sm:text-base font-bold py-3 sm:py-4 px-8 rounded-2xl hover:bg-black w-full sm:w-1/2 lg:w-1/3"
          >
            ثبت درخواست
          </motion.button>
        </motion.div>
      </motion.form>
    </motion.div>
  );
};

export default ConsultForm;