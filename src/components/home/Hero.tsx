import ProfilePicture from "./ProfilePicture";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section id="home" className="max-w-5xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="font-mono text-[#5ec8d8] text-sm mb-3">// currently: BSIT student</p>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
          Hey, I'm <span className="text-[#f2a93b]">John Casagan</span>
        </h1>
        <p className="text-[#8b8d94] leading-relaxed mb-6">
          A passionate IT student and aspiring software developer eager to
              learn and build websites and applications that are simple,
              functional, and visually appealing.
        </p>
        <div className="flex gap-4">
          <Button href="#projects" variant="primary">View projects</Button>
          <Button href="#contact" variant="outline">Get in touch</Button>
        </div>
      </div>
      <ProfilePicture />
    </section>
  );
}
