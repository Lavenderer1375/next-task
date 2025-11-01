"use client";

import { FC } from "react";
import clsx from "clsx";

interface CheckboxOption {
  label: string;
  value: string;
}

interface CheckboxGroupProps {
  label: string;
  name: string;
  options: CheckboxOption[];
  selectedValues: string[];
  onChange: (selected: string[]) => void;
}

export const CheckboxGroup: FC<CheckboxGroupProps> = ({
  label,
  name,
  options,
  selectedValues,
  onChange,
}) => {
  const handleToggle = (value: string) => {
    if (selectedValues.includes(value)) {
      onChange(selectedValues.filter((v) => v !== value));
    } else {
      onChange([...selectedValues, value]);
    }
  };

  return (
    <section className="flex flex-col gap-3 mb-4 text-right">
      <label className="font-semibold text-black text-sm">{label}</label>

      <div className="flex flex-wrap gap-x-10 justify-start">
        {options.map((option) => {
          const isChecked = selectedValues.includes(option.value);

          return (
            <label
              key={option.value}
              className={clsx(
                "flex items-center justify-between border rounded-full px-4 py-2 cursor-pointer transition-all duration-200 w-fit min-w-auto",
                isChecked
                  ? "bg-[#7A3DE2]/10 border-[#7A3DE2] text-[#7A3DE2] font-medium"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              )}
            >
              <input
                type="checkbox"
                name={name}
                value={option.value}
                checked={isChecked}
                onChange={() => handleToggle(option.value)}
                className="appearance-none w-4 h-4 border border-gray-300 rounded-md checked:bg-[#7A3DE2] checked:border-[#7A3DE2] ml-2"
              />
              <span>{option.label}</span>
            </label>
          );
        })}
      </div>
    </section>
  );
};
