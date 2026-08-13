import { Link } from "react-router-dom";
import { Terminal } from "lucide-react";

export function Header() {
  return (
    <nav className="sticky top-0 z-10 flex items-center justify-between px-8 lg:px-16 py-5 w-full bg-white/30 dark:bg-black/30 backdrop-blur-md border-b border-white/10 dark:border-white/5">
      <div className="flex items-center gap-2">
        <Terminal size={18} />
        <div className="leading-tight">
          <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
            My Portfolio
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            John Casagan
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600 dark:text-gray-300 sm:justify-end">
        <Link to="/" className="hover:text-[#e8e6e1] transition">Home</Link>
        <Link to="/about" className="hover:text-[#e8e6e1] transition">About</Link>
        <Link to="/projects" className="hover:text-[#e8e6e1] transition">Projects</Link>
        <Link to="/skills" className="hover:text-[#e8e6e1] transition">Skills</Link>
        <Link to="/contact" className="hover:text-[#e8e6e1] transition">Contact</Link>
      </div>
    </nav>
  );
}