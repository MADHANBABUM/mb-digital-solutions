import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/common/Footer";

export default function ServicesPage() {
  const services = [
    {
      title: "Website Development",
      price: "Starting ₹8,999",
      description:
        "Modern business websites, landing pages and portfolio websites built for speed and conversions.",
      icon: "/images/icons/website-3d.png",
    },
    {
      title: "AI Chatbot Solutions",
      price: "Starting ₹9,999",
      description:
        "AI-powered chatbots for websites and businesses to automate customer support.",
      icon: "/images/icons/robot-3d.png",
    },
    {
      title: "Appointment Systems",
      price: "Starting ₹19,999",
      description:
        "Online booking systems for clinics, salons, gyms and service businesses.",
      icon: "/images/icons/calendar-3d.png",
    },
    {
      title: "Maintenance & Support",
      price: "₹999 / month",
      description:
        "Website updates, monitoring, backups and technical support.",
      icon: "/images/icons/support-3d.png",
    },
  ];

  return (
    <main className="min-h-screen bg-[#050816] pt-36 text-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 text-center">
          <h1 className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-6xl font-black text-transparent">
            Our Services
          </h1>

          <p className="mt-4 text-lg text-slate-400">
            Premium digital solutions designed to help businesses grow.
          </p>
        </div>

        {/* AI Illustration */}

        <div className="mb-16 overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          <Image
            src="/images/services-ai.png"
            alt="Services AI Illustration"
            width={1400}
            height={800}
            className="w-full object-cover"
          />
        </div>

        {/* Service Cards */}

        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-[0_0_50px_rgba(139,92,246,0.20)]"
            >
              <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400" />
              <Image
                src={service.icon}
                alt={service.title}
                width={100}
                height={100}
                className="mb-6 transition duration-300 hover:scale-110"
              />

              <h2 className="mb-3 text-3xl font-bold">{service.title}</h2>

              <p className="mb-6 text-slate-400">{service.description}</p>

              <div className="mb-6 text-2xl font-bold text-violet-400">
                {service.price}
              </div>

              <a
                href="https://wa.me/919790429695"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:scale-105"
              >
                Get Quote
              </a>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
