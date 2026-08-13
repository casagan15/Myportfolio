import { skills } from "../../data/content";

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-8 py-16">
      <h2 className="text-xl font-semibold font-mono mb-8">~/skills.json</h2>
      <div className="flex flex-wrap gap-3">
        {skills.map((s, i) => (
          <span
            key={i}
            className="px-4 py-2 bg-[#14161a] border border-[#1e2128] rounded-md font-mono text-sm text-[#e8e6e1] hover:border-[#f2a93b] hover:text-[#f2a93b] transition"
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}
