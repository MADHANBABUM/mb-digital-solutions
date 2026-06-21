import TechBar from "./TechBar";
import AIDashboard from "./AIDashboard";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-40 pb-24">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-violet-600/20 blur-[140px]" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            <div className="mb-6 inline-flex rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
              ✨ Premium Websites & AI Solutions
            </div>

            <h1 className="mb-6 text-6xl font-black leading-tight lg:text-7xl">
              Build Faster.
              <br />
              Grow{" "}
              <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">
                Smarter.
              </span>
            </h1>

            <p className="mb-6 max-w-xl text-lg text-slate-400">
              We build premium websites, AI chatbots, appointment booking
              systems and digital solutions that help businesses attract more
              customers and grow online.
            </p>

            {/* Founder Card */}
            <div className="mb-8 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
              <p className="font-semibold text-white">MADHAN BABU M</p>

              <p className="text-sm text-slate-400">
                Founder • Full Stack Developer • Coimbatore, Tamil Nadu
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/919790429695"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-8 py-4 font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:scale-105"
              >
                Chat on WhatsApp
              </a>

              <Link
                href="/services"
                className="rounded-2xl border border-white/10 px-8 py-4 text-white transition hover:border-violet-500/40 hover:bg-white/5"
              >
                Explore Services
              </Link>
            </div>
          </div>

          {/* Right Side */}
          <div>
            <AIDashboard />
          </div>
        </div>

        {/* Tech Bar */}
        <TechBar />
      </div>
    </section>
  );
}
