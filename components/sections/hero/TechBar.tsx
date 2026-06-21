export default function TechBar() {
  const techs = ["Next.js", "React", "Tailwind", "Vercel", "TypeScript", "AI"];

  return (
    <div className="mt-16">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-center gap-8 text-slate-300">
          {techs.map((tech) => (
            <span key={tech} className="font-semibold">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
