import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/common/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050816] pt-36 text-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 text-center">
          <h1 className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-6xl font-black text-transparent">
            About MB Digital Solutions
          </h1>

          <p className="mt-4 text-lg text-slate-300">
            Building premium websites and AI-powered digital solutions for
            modern businesses.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
          {/* Founder */}

          <div className="mb-12">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-violet-400">
              Founder
            </p>

            <h2 className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-5xl font-black text-transparent">
              MADHAN BABU M, B.E.
            </h2>

            <p className="mt-4 text-lg text-slate-300">Founder & Developer</p>

            <p className="mt-1 tracking-wide text-slate-500">
              Coimbatore • Tamil Nadu • India
            </p>
          </div>

          {/* Mission */}

          <div className="mb-12">
            <h3 className="mb-5 text-3xl font-extrabold text-white">
              Our Mission
            </h3>

            <p className="leading-8 text-slate-300">
              MB Digital Solutions helps businesses establish a strong online
              presence through premium websites, AI chatbots, appointment
              booking systems and digital automation solutions that attract
              customers and drive growth.
            </p>
          </div>

          {/* Why Choose Us */}

          <div>
            <h3 className="mb-5 text-3xl font-extrabold text-white">
              Why Choose Us
            </h3>

            <div className="grid gap-4 md:grid-cols-2">
              {[
                "Modern Premium Designs",
                "Fast Delivery",
                "Mobile Responsive Websites",
                "AI Integration",
                "Affordable Pricing",
                "Ongoing Support",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-black/20 p-5 transition-all duration-300 hover:border-violet-500/30 hover:bg-white/5"
                >
                  ✓ {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
