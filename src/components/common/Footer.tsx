import { Link } from "react-router-dom";

const footerLinks = {
  pages: [
    { name: "Home", url: "/" },
    { name: "Projects", url: "/projects" },
    { name: "About", url: "/about" },
    { name: "Contact", url: "/contact" },
  ],
  resources: [
    { name: "GitHub", url: "https://github.com/casagan15" },
    { name: "W3School", url: "https://www.w3schools.com/" },
  ],
  connect: [
    { name: "GitHub", url: "https://github.com/casagan15" },
    { name: "Facebook", url: "https://www.facebook.com/john.escuadro.casagan/" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 md:py-12 mt-5">
      <div className="container mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-10">
        {/* About */}
        <div>
          <h2 className="text-base sm:text-lg font-bold">John Escuadro Casagan</h2>
          <p className="text-xs sm:text-sm">Aspiring Web Dev</p>
          <p className="text-xs sm:text-sm mt-2">Calatrava, Negros Occidental</p>
        </div>

        {/* Pages */}
        <div>
          <h3 className="font-semibold mb-2 text-sm sm:text-base">Pages</h3>
          <ul className="space-y-1 text-xs sm:text-sm">
            {footerLinks.pages.map((link) => (
              <li key={link.name}>
                <Link to={link.url} className="hover:text-blue-500 transition">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold mb-2 text-sm sm:text-base">Resources</h3>
          <ul className="space-y-1 text-xs sm:text-sm">
            {footerLinks.resources.map((link) => (
              <li key={link.name}>
                <a
                  href={link.url}
                  className="hover:text-blue-500"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h3 className="font-semibold mb-2 text-sm sm:text-base">Connect</h3>
          <ul className="space-y-1 text-xs sm:text-sm">
            {footerLinks.connect.map((link) => (
              <li key={link.name}>
                <a
                  href={link.url}
                  className="hover:text-blue-500"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="text-center text-xs sm:text-sm text-gray-500 mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gray-300">
        © 2026. All rights reserved.
      </div>
    </footer>
  );
}