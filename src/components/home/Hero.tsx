import ProfilePicture from "./ProfilePicture";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section id="home" className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20 grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center">
      <div>
        <p className="font-mono text-[#5ec8d8] text-xs sm:text-sm mb-3">// currently: BSIT student</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
          Hey, I'm <span className="text-[#000000]">John Casagan</span>
        </h1>
        <p className="text-[#0e0e10] leading-relaxed mb-6 text-sm sm:text-base">
          A passionate IT student and aspiring software developer eager to
              learn and build websites and applications that are simple,
              functional, and visually appealing.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Button href="/projects" variant="primary">View projects</Button>
          <Button href="/contact" variant="outline">Get in touch</Button>
        </div>
      </div>
      <ProfilePicture />
    </section>
  );
}
