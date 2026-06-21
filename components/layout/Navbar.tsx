"use client";

import Link from "next/link";
import Image from "next/image";
export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-black/40 px-8 py-5 backdrop-blur-xl">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="MB Digital Solutions"
              width={260}
              height={80}
              priority
              className="h-auto w-auto"
            />
          </Link>

          {/* Navigation */}
          <nav className="hidden items-center gap-10 text-white lg:flex">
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

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/919790429695"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:scale-105"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
