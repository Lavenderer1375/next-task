"use client";

import { FC, ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "icon";
  isActive?: boolean;
}

export const Button: FC<ButtonProps> = ({
  variant = "primary",
  isActive = false,
  className,
  children,
  ...props
}) => {
  const baseStyles =
    "transition-colors duration-300 focus:outline-none flex items-center justify-center";

  const variants = {
    primary:
      "bg-[#7A3DE2] text-white font-bold px-6 py-3 sm:px-8 sm:py-4 rounded-lg hover:bg-[#937DFF]",
    icon: "p-2 text-gray-700 hover:text-black",
  };

  return (
    <button
      className={clsx(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};
