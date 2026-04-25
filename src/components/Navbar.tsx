"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("");
  const [sticky, setSticky] = useState(false);
  	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  	useEffect(() => {
  		const handleEscape = (e: KeyboardEvent) => {
  			if (e.key === "Escape" && mobileMenuOpen) {
  				setMobileMenuOpen(false);
  			}
  		};
  		if (mobileMenuOpen) {
  			document.body.style.overflow = "hidden";
  			document.addEventListener("keydown", handleEscape);
  		} else {
  			document.body.style.overflow = "";
  		}
  		return () => {
  			document.body.style.overflow = "";
  			document.removeEventListener("keydown", handleEscape);
  		};
  	}, [mobileMenuOpen]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveSection(window.location.hash);
    const handleScroll = () => setSticky(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = sticky
    ? "text-xs leading-4 tracking-wider"
    : "text-sm tracking-wider";

  const activeStyle = (href: string) =>
    (pathname === href.replace("#", "") || pathname === "/") &&
    activeSection === href
      ? "text-[#886DFF]"
      : sticky
        ? "text-white hover:text-slate-100"
        : "text-gray-300 hover:text-white";

  const padding = sticky ? "py-2 px-4" : "py-4 px-4 md:px-6";

  return (
    <>
      <nav
        className={`${sticky ? "fixed" : "absolute"} top-0 left-0 right-0 z-50 flex items-center justify-between ${padding} transition-all duration-300 ease-out ${sticky ? "bg-[rgba(11,15,25,0.9)] border border-white/10 backdrop-blur-md shadow-lg" : ""}`}
      >
        <Link href="/" className="shrink-0">
          <Image
            src="/svg/zeta-logo-header-white.svg"
            alt="Zeta Tech"
            width={sticky ? 36 : 66}
            height={sticky ? 24 : 44}
            className={`object-contain transition-all duration-300 ease-out ${sticky ? "scale-90" : "scale-100"}`}
          />
        </Link>

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-4 md:gap-10 uppercase font-semibold">
          <Link
            href="/"
            className={`${linkClass} transition-colors duration-300 ${activeStyle("")}`}
          >
            HOME
          </Link>
          <Link
            href="/who-we-are"
            className={`${linkClass} transition-colors duration-300 ${activeStyle("#who-we-are")}`}
          >
            WHO WE ARE
          </Link>
          <Link
            href="/#services"
            className={`${linkClass} transition-colors duration-300 ${activeStyle("#services")}`}
          >
            SERVICES
          </Link>
          <Link
            href="/contact"
            className={`${linkClass} transition-colors duration-300 ${activeStyle("/contact")}`}
          >
            CONTACT
          </Link>
        </div>

      		<button
      			className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
      			onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      			aria-label="Toggle navigation menu"
      			aria-expanded={mobileMenuOpen}
      		>
          <span
            className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
              mobileMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
              mobileMenuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
              mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-[#0B0D1A] z-40 md:hidden flex flex-col items-center justify-center gap-8"
          onClick={() => setMobileMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <Link
            href="/"
            className="text-white text-xl font-semibold uppercase tracking-wider"
            onClick={() => setMobileMenuOpen(false)}
          >
            HOME
          </Link>
          <Link
            href="/who-we-are"
            className="text-white text-xl font-semibold uppercase tracking-wider"
            onClick={() => setMobileMenuOpen(false)}
          >
            WHO WE ARE
          </Link>
          <Link
            href="/#services"
            className="text-white text-xl font-semibold uppercase tracking-wider"
            onClick={() => setMobileMenuOpen(false)}
          >
            SERVICES
          </Link>
          <Link
            href="/contact"
            className="text-white text-xl font-semibold uppercase tracking-wider"
            onClick={() => setMobileMenuOpen(false)}
          >
            CONTACT
          </Link>
        </div>
      )}
    </>
  );
}