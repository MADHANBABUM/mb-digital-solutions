import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/common/Footer";

export default function ProjectsPage() {
  const projects = [
    {
      title: "Restaurant Website",
      image: "/images/projects/restaurant-project.png",
      description:
        "Online menu, table booking, WhatsApp ordering and customer engagement.",
      features: ["Online Menu", "Table Booking", "WhatsApp Ordering"],
    },
    {
      title: "Clinic Website",
      image: "/images/projects/clinic-project.png",
      description:
        "Professional healthcare website with appointment booking and doctor profiles.",
      features: ["Appointment Booking", "Doctor Profiles", "Patient Forms"],
    },
    {
      title: "Gym Website",
      image: "/images/projects/gym-project.png",
      description:
        "Membership plans, trainer information and lead generation system.",
      features: ["Membership Plans", "Trainer Profiles", "Lead Capture"],
    },
  ];

  return (
    <main className="min-h-screen bg-[#050816] pt-36 text-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 text-center">
          <h1 className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-6xl font-black text-transparent">
            Portfolio Projects
          </h1>

          <p className="mt-4 text-lg text-slate-400">
            Sample solutions we can build for businesses.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/30 hover:bg-white/[0.07] hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]"
            >
              <div className="mb-6 overflow-hidden rounded-2xl">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={800}
                  height={500}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <h2 className="mb-4 text-3xl font-bold">{project.title}</h2>

              <p className="mb-6 text-slate-400">{project.description}</p>

              <ul className="space-y-3">
                {project.features.map((feature) => (
                  <li key={feature} className="text-slate-300">
                    ✓ {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
