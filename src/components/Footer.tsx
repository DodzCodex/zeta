"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="py-20 px-8 md:px-[120px]"
      style={{ background: "#060A14" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Main Content: Left + Right */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 justify-between mb-12">
          {/* Left: Brand + Newsletter */}
          <div className="w-full md:w-auto">
            {/* Logo */}
            <div className="flex items-center gap-4 mb-8">
              <Image
                src="/svg/zeta-logo-text.svg"
                alt="Z"
                width={172}
                height={100}
                className="w-32 md:w-auto"
              />
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-white/50 text-base mb-6">
                Subscribe our newsletter:
              </p>
              <div className="relative w-full md:w-[246px] group">
                <input
                  type="email"
                  placeholder="ENTER YOUR EMAIL"
                  className="w-full bg-[#181D31] text-[12px] font-medium tracking-widest text-white/50 placeholder:text-white/30 rounded-full py-4 pl-6 pr-14 outline-none border border-white/5 transition-all duration-300 focus:ring-2 focus:ring-[#886DFF] focus:ring-offset-[3px] focus:ring-offset-[#060912]"
                />
                <button className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#886DFF] flex items-center justify-center hover:bg-[#7253fa] transition-all duration-500 shadow-[0_0_15px_rgba(136,109,255,0.4)] group-focus-within:bg-[#7253fa] group-focus-within:scale-105">
                  <ArrowRight
                    size={18}
                    className="text-white transition-transform duration-500 group-focus-within:rotate-[-45deg]"
                    strokeWidth={2.5}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Navigation & Location */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-20">
            {/* Navigation */}
            <div>
              <h5 className="text-white/40 font-medium mb-6 text-xs uppercase tracking-widest">
                NAVIGATE
              </h5>
              <ul className="space-y-4">
                {["Home", "Who we are", "Services", "Contact"].map((l) => (
                  <li key={l}>
                    <Link
                      href={
                        l === "Contact"
                          ? "/contact"
                          : l === "Home"
                            ? "/"
                            : l === "Who we are"
                              ? "/who-we-are"
                              : `/#${l.toLowerCase().replace(/\s+/g, "")}`
                      }
                      className="text-gray-300 hover:text-white text-[15px] font-medium transition-colors"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location */}
            <div className="max-w-[220px]">
              <h5 className="text-white/40 font-medium mb-6 text-xs uppercase tracking-widest">
                LOCATION
              </h5>
              <h6 className="text-gray-100 font-medium text-[15px] mb-3">
                Jakarta Selatan
              </h6>
              <p className="text-[#888891] text-sm leading-relaxed">
                Gedung Wirausaha, Jl HR Rasuna Said (Setiabudi)
              </p>
            </div>
          </div>
        </div>

        {/* Bottom: Socials & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <a
              href="https://www.instagram.com/zetatech.asia/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-md flex items-center justify-center text-gray-400 border border-white/10 hover:text-white hover:bg-white/5 transition-all"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/zetaid/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-md flex items-center justify-center text-gray-400 border border-white/10 hover:text-white hover:bg-white/5 transition-all"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          </div>
          <p className="text-gray-400 text-xs">
            © Copyright 2026 - ZETA All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
