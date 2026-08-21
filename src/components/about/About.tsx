
import { FiGithub, FiFacebook, FiInstagram } from "react-icons/fi";
import { BriefcaseBusiness } from "lucide-react";
import { ClipboardList } from "lucide-react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function AboutPage() {
  return (
    <div id="about" className="min-h-screen bg-[rgb(234,236,241)] text-[#1f2937] transition-colors duration-500">
      <section className="relative mt-6 px-4 sm:px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="relative h-44 overflow-hidden rounded-2xl  border-[#2a2e37] shadow-2xl sm:h-56 md:h-[300px]">
            <img
              src="/cover.jpg"
              alt="Cover"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
          </div>

          <div className="absolute -bottom-20 left-6 sm:left-10 md:left-12">
            <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-[#0d0f13] bg-[#14161a] shadow-lg sm:h-28 sm:w-28 md:h-32 md:w-32">
              <img
                src="/profile.jpg"
                alt="John Casagan"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:mt-20 sm:px-6 md:mt-2 md:px-10">
        <div className="pl-0 sm:pl-4 md:pl-24">
          <h2 className="text-lg font-bold text-[#111827] sm:text-xl md:text-3xl">John Casagan</h2>
          <p className="mt-1 text-sm text-[#475569] italic sm:text-base">
            Aspiring Software Developer
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 sm:gap-8 px-4 py-6 sm:py-8 md:py-10 sm:px-6 md:grid-cols-[1.05fr_1.25fr] md:px-10">
        {/* About Box */}
        <div className="flex min-h-auto md:min-h-[540px] flex-col rounded-xl bg-white p-4 sm:p-6 shadow-md transition duration-300 hover:shadow-lg dark:bg-gray-800">
          <h3 className="mb-4 flex items-center gap-2 text-lg sm:text-xl font-semibold text-[#111827]">
            <BriefcaseBusiness
              size={20}
              className="text-[#111827]"
            />{" "}
            About
          </h3>
          <p className="mb-4 text-sm leading-relaxed text-gray-600 sm:text-base dark:text-gray-300">
            Hi! I'm John Casagan, an aspiring software developer and IT student.
            I enjoy building simple and responsive web applications using modern
            technologies like React, Next.js, and Tailwind CSS. I am passionate
            about learning new technologies and improving my skills through
            personal projects and practice.
          </p>

          <div className="mt-auto grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Socials */}
            <div>
              <h4 className="mb-4 font-semibold text-gray-800 dark:text-gray-200">
                Socials
              </h4>
              <div className="flex flex-col gap-3">
                <a
                  href="https://github.com/casagan15"
                  className="flex items-center gap-2 text-gray-600 transition duration-200 hover:translate-x-1 hover:text-black dark:text-gray-300 dark:hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiGithub size={16} /> GitHub
                </a>
                <a
                  href="https://www.instagram.com/sungjohunn"
                  className="flex items-center gap-2 text-gray-600 transition duration-200 hover:translate-x-1 hover:text-black dark:text-gray-300 dark:hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiInstagram size={16} /> Instagram
                </a>
                <a
                  href="https://www.facebook.com/john.escuadro.casagan/"
                  className="flex items-center gap-2 text-gray-600 transition duration-200 hover:translate-x-1 hover:text-black dark:text-gray-300 dark:hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiFacebook size={16} /> Facebook
                </a>
                <a href="/resume.pdf" download className="mt-3 inline-block">
                  <button className="w-fit rounded-lg bg-black px-4 py-2 text-sm text-white transition duration-300 hover:bg-gray-800 dark:hover:bg-gray-700">
                    Download Resume
                  </button>
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-4 font-semibold text-gray-800 dark:text-gray-200">
                Contact
              </h4>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <Mail size={16}
                    className="shrink-0 text-gray-600 dark:text-gray-300"
                  />
                  <a
                    href="mailto:johncasagan23@gmail.com"
                    className="text-sm break-all transition hover:text-black dark:hover:text-white"
                  >
                    johncasagan23@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Phone
                    size={16}
                    className="shrink-0 text-gray-600 dark:text-gray-300"
                  />
                  <a
                    href="tel:+639927934939"
                    className="transition hover:text-black dark:hover:text-white"
                  >
                    +63 9927934939
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-gray-600 dark:text-gray-300"
                  />
                  <a
                    href="https://www.google.com/maps?q=Cebu,Philippines"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-black dark:hover:text-white"
                  >
                    Cebu, Philippines
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Experience Box */}
        <div className="flex min-h-auto md:min-h-[540px] flex-col rounded-xl bg-white p-4 sm:p-6 shadow-md transition duration-300 hover:shadow-lg dark:bg-gray-800">
          <h3 className="mb-6 flex items-center gap-2 text-lg sm:text-xl font-semibold text-[#111827]\">
            <ClipboardList size={20} className="text-[#111827]" /> Experience
          </h3>
          <div className="relative ml-4 flex-1 space-y-6 border-l-2 border-gray-300 dark:border-gray-600">
            {/* Timeline dots */}
            <div className="relative pl-6">
              <span className="absolute -left-2 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-gray-700 shadow dark:border-gray-900 dark:bg-gray-300"></span>
              <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                IT Student – Learning Journey
              </h4>
              <span className="text-sm text-gray-400 dark:text-gray-500">
                2023-Present
              </span>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Started studying IT and learning core concepts like programming,
                networking, and web development. Continuously practicing through
                simple projects.
              </p>
            </div>

            {/* Other experiences */}
            <div className="relative pl-6">
              <span className="absolute -left-2 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-gray-700 shadow dark:border-gray-900 dark:bg-gray-300"></span>
              <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                First Web Project
              </h4>
              <span className="text-sm text-gray-400 dark:text-gray-500">
                2024-Present
              </span>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                1st build a project Fast-kaon / Personal Portfolio
              </p>
            </div>

            <div className="relative pl-6">
              <span className="absolute -left-2 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-gray-700 shadow dark:border-gray-900 dark:bg-gray-300"></span>
              <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                Improving Web Development Skills
              </h4>
              <span className="text-sm text-gray-400 dark:text-gray-500">
                2025-Present
              </span>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Continuing to practice HTML, CSS, and JavaScript while exploring
                React. Building small projects to improve understanding of
                frontend development.
              </p>
            </div>

            <div className="relative pl-6">
              <span className="absolute -left-2 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-gray-700 shadow dark:border-gray-900 dark:bg-gray-300"></span>
              <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                Ongoing Learning & Development
              </h4>
              <span className="text-sm text-gray-400 dark:text-gray-500">
                2026-Present
              </span>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Still learning and improving, focusing on writing better code
                and building more meaningful projects.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}