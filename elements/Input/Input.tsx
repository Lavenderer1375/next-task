"use client";

import { FC, InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import clsx from "clsx";

type InputProps =
  | ({
      as?: "input";
    } & InputHTMLAttributes<HTMLInputElement>)
  | ({
      as: "textarea";
    } & TextareaHTMLAttributes<HTMLTextAreaElement>)
  | ({ as: "phone" } & InputHTMLAttributes<HTMLInputElement>);

interface BaseProps {
  label: string;
  id: string;
  required?: boolean;
  className?: string;
  errorMessage?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

export const Input: FC<InputProps & BaseProps> = ({
  label,
  id,
  required = false,
  as = "input",
  className,
  errorMessage,
  helperText,
  icon,
  ...props
}) => {
  const baseStyles =
    "w-full border rounded-lg px-4 py-2 text-gray-800 focus:outline-none transition-all duration-200";

  const inputStyles = clsx(
    baseStyles,
    {
      "border-gray-300 focus:ring-2 focus:ring-[#7A3DE2]":
        !errorMessage && !props.disabled,
      "border-red-500 focus:ring-2 focus:ring-red-400": errorMessage,
      "bg-gray-100 cursor-not-allowed": props.disabled,
    },
    className
  );

  const Label = (
    <label htmlFor={id} className="font-semibold text-black text-right text-sm">
      {label}
      {required && <span className="text-red-500 mr-1">*</span>}
    </label>
  );

  const Field = (
    <div className="relative">
      {as === "textarea" ? (
        <textarea
          id={id}
          required={required}
          className={clsx(
            inputStyles,
            "min-h-[120px] resize-y",
            icon && "pr-10"
          )}
          {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          required={required}
          className={clsx(inputStyles, icon && "pr-10")} // 👈 add padding if icon exists
          {...(props as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}

      {icon && (
        <span className="absolute inset-y-0 right-3 flex items-center text-gray-400 pointer-events-none">
          {icon}
        </span>
      )}
    </div>
  );

  return (
    <section className="flex flex-col gap-2 mb-4 text-right">
      {Label}
      {Field}
      {errorMessage ? (
        <p className="text-red-500 text-sm font-medium mt-1">{errorMessage}</p>
      ) : helperText ? (
        <p className="text-gray-500 text-sm mt-1">{helperText}</p>
      ) : null}
    </section>
  );
};
