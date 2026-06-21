"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-black/40 px-6 py-4 backdrop-blur-xl">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="MB Digital Solutions"
              width={220}
              height={70}
              priority
              className="h-auto w-auto max-w-[180px] md:max-w-[240px]"
            />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-10 text-white">
            <Link href="/" className="transition hover:text-violet-400">
              Home
            </Link>

            <Link href="/services" className="transition hover:text-violet-400">
              Services
            </Link>

            <Link href="/projects" className="transition hover:text-violet-400">
              Projects
            </Link>

            <Link href="/about" className="transition hover:text-violet-400">
              About
            </Link>

            <Link href="/contact" className="transition hover:text-violet-400">
              Contact
            </Link>
          </nav>

          {/* Desktop WhatsApp */}
          <a
            href="https://wa.me/919790429695"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:block rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:scale-105"
          >
            Chat on WhatsApp
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-3xl text-white lg:hidden"
          >
            ☰
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="mt-3 rounded-3xl border border-white/10 bg-black/80 p-6 backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-5 text-white">
              <Link href="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>

              <Link href="/services" onClick={() => setMenuOpen(false)}>
                Services
              </Link>

              <Link href="/projects" onClick={() => setMenuOpen(false)}>
                Projects
              </Link>

              <Link href="/about" onClick={() => setMenuOpen(false)}>
                About
              </Link>

              <Link href="/contact" onClick={() => setMenuOpen(false)}>
                Contact
              </Link>

              <a
                href="https://wa.me/919790429695"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-3 text-center font-semibold text-white"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
