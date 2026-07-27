"use client";

import { useState } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black border-b border-white/10">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 py-4">
        <Link href="/" className="text-white font-semibold text-lg">
          🍃<span>LAZER</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <NavLink href={link.href} className="text-sm">
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="hidden md:inline-block text-sm px-5 py-2 rounded-full border border-white/20 text-white hover:bg-white hover:text-black"
        >
          Let&apos;s Talk
        </Link>

        <button
          onClick={toggleMenu}
          aria-label="Toggle menu"
          className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 relative z-50"
        >
          <span
            className={`w-6 h-0.5 bg-white transition-all ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`w-6 h-0.5 bg-white transition-all ${isMenuOpen ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`w-6 h-0.5 bg-white transition-all ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </nav>

 
      {isMenuOpen && (
        <div
          onClick={closeMenu}
          className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm"
        />
      )}

      <div
        className={`md:hidden fixed top-0 right-0 h-screen w-[80%] max-w-sm bg-black border-l border-white/10 transition-transform duration-300 ease-in-out flex flex-col ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
 
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <span className="text-white font-semibold text-lg">🍃 LAZER</span>
          <button
            onClick={closeMenu}
            aria-label="Close menu"
            className="text-white text-2xl"
          >
            ✕
          </button>
        </div>

 
        <ul className="flex flex-col px-6 py-4">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-white/5">
              <NavLink
                href={link.href}
                onClick={closeMenu}
                className="block py-4 text-lg"
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mt-auto px-6 py-6 border-t border-white/10">
          <Link
            href="/contact"
            onClick={closeMenu}
            className="block text-center px-6 py-3 rounded-full border border-pink-500 text-pink-500 font-medium"
          >
            Let&apos;s Talk
          </Link>
        </div>
      </div>
    </header>
  );
}
