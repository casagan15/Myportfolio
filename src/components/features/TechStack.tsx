import { skills } from "../../data/content";

export default function TechStack() {
  return (
    <section id="tech-stack" className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16">
      <h2 className="text-lg sm:text-xl font-semibold font-mono mb-6 sm:mb-8">~/tech-stack.json</h2>
      <div className="grid grid-cols-1 justify-items-center gap-y-[14px] sm:grid-cols-[repeat(auto-fit,234px)] sm:gap-x-[15px]">
        {skills.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={i}
              className="flex h-[54px] w-full max-w-none items-center gap-3 border border-dashed border-[#d9d9d9] bg-white px-[15px] transition hover:border-[#f2a93b] sm:max-w-[234px]"
            >
              <Icon size={24} className="shrink-0" style={{ color: s.color }} />
              <span className="font-mono text-[14px] text-[#111111]">{s.name}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}