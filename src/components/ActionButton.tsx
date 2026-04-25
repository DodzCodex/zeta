"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ActionButtonProps {
  label: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
  showArrow?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
}

export default function ActionButton({
  label,
  href,
  type = "button",
  onClick,
  className = "",
  showArrow = true,
  disabled = false,
  isLoading = false,
}: ActionButtonProps) {
  const baseStyles =
    "group inline-flex items-center justify-center gap-3 pl-8 pr-4 py-3 bg-[#4D2BD4] text-white rounded-full font-bold text-xs tracking-wider transition-all duration-300 shadow-[0_0_24px_rgba(77,43,212,0.6)]";

  const hoverStyles = "hover:ring-2 hover:ring-[#4D2BD4] hover:ring-offset-4 hover:ring-offset-slate-900";

  const isDisabledOrLoading = disabled || isLoading;
  const finalClassName = isDisabledOrLoading
    ? `${baseStyles} opacity-50 cursor-not-allowed`.trim()
    : `${baseStyles} ${hoverStyles} ${className}`.trim();

  const content = isLoading ? (
    <span className="flex items-center gap-2">
      <svg
        className="animate-spin h-4 w-4"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      <span className="uppercase">Sending...</span>
    </span>
  ) : (
    <>
      <span className="uppercase">{label}</span>
      {showArrow && (
        <span className={`bg-white rounded-full w-8 h-8 flex items-center justify-center ml-2 transition-transform duration-300 ${
          isDisabledOrLoading ? "" : "group-hover:rotate-[-45deg]"
        }`}>
          <ArrowRight size={16} className="text-[#531EC4]" strokeWidth={2.5} />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={finalClassName}
        aria-disabled={isDisabledOrLoading}
        tabIndex={isDisabledOrLoading ? -1 : undefined}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabledOrLoading}
      className={finalClassName}
      aria-disabled={isDisabledOrLoading}
    >
      {content}
    </button>
  );
}
