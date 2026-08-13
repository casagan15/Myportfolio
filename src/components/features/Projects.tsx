import { useNavigate } from "react-router-dom";
import { Globe } from "lucide-react";

interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  website: string;
}

const projects: Project[] = [
  {
    title: "Fast-Kaon",
    description:
      "The Fast Kaon website was developed using modern web technologies such as HTML, CSS, and JavaScript for the structure, design, and interactivity of the platform.",
    image: "/project1.png",
    tech: ["HTML", "CSS", "JavaScript"],
    website: "https://fast-kaon.vercel.app/",
  },
  {
    title: "Technoplay",
    description:
      "Technoplay is a fun and interactive platform that helps users learn technology through tutorials, exercises, and challenges.",
    image: "/project2.jpg",
    tech: ["React.js", "Node.js"],
    website: "https://techno-play-mini-shop-rico.vercel.app/",
  },
  {
    title: "My Portfolio2",
    description:
      "A personal portfolio website built to showcase my projects and skills as an aspiring IT student, featuring a clean and responsive design.",
    image: "/project3.jpg",
    tech: ["HTML", "CSS"],
    website: "https://github.com/casagan15/FastKaon.git",
  },
];

export default function ProjectsPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen px-16 py-20 bg-gray-50 dark:bg-gray-900 text-black dark:text-white transition-colors duration-500">
      <section className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-4">My Projects</h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Here are some of the projects I've built while learning web
          development.
        </p>
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="rounded-2xl border p-4 shadow-sm flex flex-col h-full hover:scale-105 transition transform bg-white dark:bg-gray-800"
          >
            <div className="w-full relative mb-4 aspect-video rounded-xl overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="font-semibold text-lg mb-2">{project.title}</h3>

            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs bg-gray-200 dark:bg-gray-700 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-auto">
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="flex items-center gap-2 bg-black text-white px-2.5 py-1 text-xs rounded-full hover:bg-gray-800 transition">
                  <Globe size={16} />
                  Website
                </button>
              </a>
            </div>
          </div>
        ))}
      </section>

      <section className="flex items-center justify-center mt-20">
        <div className="w-full max-w-6xl rounded-2xl bg-black p-16 text-center shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Have a project in mind? Let's learn and build it together.
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Whether it's a school project, collaboration, or learning
            opportunity, I'm ready to grow and contribute with dedication and
            passion.
          </p>
          <button
            className="bg-white text-black font-medium px-8 py-3 rounded-xl shadow-md hover:bg-gray-200 transition duration-300"
            onClick={() => navigate("/contact")}
          >
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );
}