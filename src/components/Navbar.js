"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Doctors", href: "/doctors" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("/");

  /* ---- sticky shadow on scroll ---- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---- sync active link with current path ---- */
  useEffect(() => {
    setActiveLink(window.location.pathname);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-lg" : "shadow-sm"
      }`}
    >
      {/* ---- Top utility bar (desktop only) ---- */}
      <div className="hidden lg:block bg-[#0e7490] text-white text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5">
          <span>India&rsquo;s Most Trusted Healthcare Platform</span>
          <a
            href="tel:+918888888888"
            className="flex items-center gap-1.5 font-medium hover:underline"
          >
            {/* phone icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h2.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            +91 88888-88888
          </a>
        </div>
      </div>

      {/* ---- Main navbar ---- */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          {/* shield / cross icon */}
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0e7490] text-white text-lg font-bold">
            R
          </span>
          <span className="text-xl font-extrabold tracking-tight">
            <span className="text-[#0e7490]">Raksha</span>{" "}
            <span className="text-gray-800">360</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setActiveLink(link.href)}
                className={`relative text-sm font-semibold transition-colors duration-200 ${
                  activeLink === link.href
                    ? "text-[#0e7490]"
                    : "text-gray-700 hover:text-[#0e7490]"
                }`}
              >
                {link.name}
                {activeLink === link.href && (
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#0e7490]" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA + phone */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href="tel:+918888888888"
            className="text-sm font-semibold text-gray-700 hover:text-[#0e7490] lg:hidden xl:inline-flex items-center gap-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h2.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            +91 88888-88888
          </a>
          <Link
            href="/book-consultation"
            className="rounded-full bg-[#f97316] px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-[#ea580c] hover:shadow-lg active:scale-95"
          >
            Book Free Consultation
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-md lg:hidden text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* ---- Mobile slide-down menu ---- */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-gray-100 bg-white px-4 pb-6 pt-2">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => {
                    setActiveLink(link.href);
                    setMobileOpen(false);
                  }}
                  className={`block rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    activeLink === link.href
                      ? "bg-[#0e7490]/10 text-[#0e7490]"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile phone */}
          <a
            href="tel:+918888888888"
            className="mt-4 flex items-center gap-2 px-4 text-sm font-semibold text-gray-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-[#0e7490]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h2.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            +91 88888-88888
          </a>

          {/* Mobile CTA */}
          <Link
            href="/book-consultation"
            onClick={() => setMobileOpen(false)}
            className="mt-4 block rounded-full bg-[#f97316] px-6 py-3 text-center text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-[#ea580c]"
          >
            Book Free Consultation
          </Link>
        </div>
      </div>
    </header>
  );
}
