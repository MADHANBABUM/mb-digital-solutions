import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/common/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#050816] pt-36 text-white">
      <Navbar />

      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="mb-16 text-center">
          <h1 className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-6xl font-black text-transparent">
            Contact Us
          </h1>

          <p className="mt-4 text-lg text-slate-300">
            Let's discuss your next project.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-violet-400">Founder</h2>

              <p className="mt-2 text-xl font-semibold text-white">
                MADHAN BABU M, B.E.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-violet-400">Phone</h2>

              <p className="mt-2 text-slate-300">+91 9790429695</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-violet-400">Email</h2>

              <p className="mt-2 text-slate-300">madhanbabumani4@gmail.com</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-violet-400">Location</h2>

              <p className="mt-2 text-slate-300">
                Coimbatore • Tamil Nadu • India
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://wa.me/919790429695"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:scale-105"
            >
              WhatsApp
            </a>

            <a
              href="tel:+919790429695"
              className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-2.5 text-sm font-semibold text-cyan-300 backdrop-blur-xl transition hover:scale-105 hover:bg-cyan-500/20"
            >
              Call Now
            </a>

            <a
              href="mailto:madhanbabumani4@gmail.com"
              className="rounded-full border border-violet-400/30 bg-violet-500/10 px-5 py-2.5 text-sm font-semibold text-violet-300 backdrop-blur-xl transition hover:scale-105 hover:bg-violet-500/20"
            >
              Send Email
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
