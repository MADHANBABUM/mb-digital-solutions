export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="mx-auto max-w-5xl px-6 py-16 text-center">
        <h2 className="mb-5 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-3xl font-black text-transparent">
          MB DIGITAL SOLUTIONS
        </h2>

        <p className="mx-auto mb-8 max-w-2xl text-sm leading-7 text-slate-400">
          Helping businesses build premium websites, AI chatbots, appointment
          systems and digital solutions.
        </p>

        <div className="space-y-2 text-sm text-slate-500">
          <p>Founder: MADHAN BABU M, B.E.</p>
          <p>Coimbatore, Tamil Nadu</p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="https://wa.me/919790429695"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-green-500/20 bg-green-500/10 px-5 py-2.5 text-sm font-medium text-green-300 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-green-400/40 hover:bg-green-500/20"
          >
            WhatsApp
          </a>

          <a
            href="tel:+919790429695"
            className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-300 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-cyan-400/40 hover:bg-cyan-500/20"
          >
            Call
          </a>

          <a
            href="mailto:madhanbabumani4@gmail.com"
            className="rounded-xl border border-violet-500/20 bg-violet-500/10 px-5 py-2.5 text-sm font-medium text-violet-300 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-violet-400/40 hover:bg-violet-500/20"
          >
            Gmail
          </a>
        </div>

        <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <p className="mt-6 text-xs text-slate-600">
          © 2026 MB Digital Solutions. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
