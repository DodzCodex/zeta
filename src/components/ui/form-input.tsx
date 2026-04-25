"use client";

import Image from "next/image";
import { ChangeEvent } from "react";

interface FormInputProps {
  label: string;
  type?: "text" | "email" | "tel";
  placeholder?: string;
  required?: boolean;
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function FormInput({
  label,
  type = "text",
  placeholder,
  required = false,
  className = "",
  value,
  onChange,
}: FormInputProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <label className="text-[11px] font-bold text-[#ADADAD] uppercase tracking-[0.15em]">
        {label}
        {required && "*"}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        required={required}
        className="w-full h-[52px] bg-white border border-black/20 rounded-xl px-6 focus:outline-none focus:ring-2 focus:ring-[#886DFF]/10 focus:border-[#886DFF] transition-all text-gray-900 font-medium placeholder:text-[#CFCFCF]"
      />
    </div>
  );
}

interface FormSelectProps {
  label: string;
  options: string[];
  required?: boolean;
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function FormSelect({
  label,
  options,
  required = false,
  className = "",
  value,
  onChange,
}: FormSelectProps) {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <label className="text-[11px] font-bold text-[#ADADAD] uppercase tracking-[0.15em]">
        {label}
        {required && "*"}
      </label>
      <div className="relative group">
        <select
          className="w-full h-[52px] bg-white border border-black/20 rounded-xl px-6 appearance-none focus:outline-none focus:ring-2 focus:ring-[#886DFF]/10 focus:border-[#886DFF] transition-all cursor-pointer text-gray-700 font-medium"
          value={value}
          onChange={handleChange}
          required={required}
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-30">
          <Image
            src="/icons/ic-chevron-down.svg"
            alt=""
            width={16}
            height={16}
          />
        </div>
      </div>
    </div>
  );
}

interface FormTextareaProps {
  label: string;
  placeholder?: string;
  required?: boolean;
  rows?: number;
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function FormTextarea({
  label,
  placeholder,
  required = false,
  rows = 4,
  className = "",
  value,
  onChange,
}: FormTextareaProps) {
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <label className="text-[11px] font-bold text-[#ADADAD] uppercase tracking-[0.15em]">
        {label}
        {required && "*"}
      </label>
      <textarea
        placeholder={placeholder}
        rows={rows}
        value={value}
        onChange={handleChange}
        required={required}
        className="w-full h-[148px] bg-white border border-black/10 rounded-xl py-5 px-6 focus:outline-none focus:ring-2 focus:ring-[#886DFF]/10 focus:border-[#886DFF] transition-all text-gray-900 font-medium placeholder:text-[#CFCFCF] resize-none"
      />
    </div>
  );
}