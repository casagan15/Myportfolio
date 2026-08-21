import { Link } from "react-router-dom";
import { Terminal } from "lucide-react";

export function Header() {
  return (
    <nav className="sticky top-0 z-10 flex w-full flex-col gap-3 border-b border-white/10 bg-white/30 px-4 py-4 backdrop-blur-md dark:border-white/5 dark:bg-black/30 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5 md:px-8 lg:px-16">
      <div className="flex items-center gap-2">
        <Terminal size={16} className="sm:w-[18px] sm:h-[18px]" />
        <div className="leading-tight">
          <h1 className="text-sm sm:text-lg md:text-lg font-semibold tracking-tight">
            My Portfolio
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            John Casagan
          </p>
        </div>
      </div>

      <div className="flex w-full flex-wrap gap-x-4 gap-y-2 text-xs text-gray-600 dark:text-gray-300 sm:w-auto sm:justify-end sm:text-sm">
        <Link to="/" className="hover:text-[#e8e6e1] transition">Home</Link>
        <Link to="/about" className="hover:text-[#e8e6e1] transition">About</Link>
        <Link to="/projects" className="hover:text-[#e8e6e1] transition">Projects</Link>
        <Link to="/tech-stack" className="hover:text-[#e8e6e1] transition">tech-stack</Link>
        <Link to="/contact" className="hover:text-[#e8e6e1] transition">Contact</Link>
      </div>
    </nav>
  );
}