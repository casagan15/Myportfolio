import { Project } from "../types";
import { IconType } from "react-icons";
import {
  SiSharp,
  SiPhp,
  SiMysql,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiBootstrap,
  SiVsco,
  SiWordpress,
  SiTypescript,
  SiGithub,
  SiDocker,
  SiFigma,
  SiLaravel,
} from "react-icons/si";
import { Braces } from "lucide-react";
export const projects: Project[] = [
  {
    file: "MarketService.cs",
    lang: "C#",
    title: "Shop / Market Simulation System",
    desc: "OOP-based simulation with exception handling, guard clauses, and a clean business-logic layer separating MarketService from Program.cs.",
    tags: ["C#", "OOP", "Exception Handling"],
  },
  {
    file: "ClassesObjects.php",
    lang: "PHP",
    title: "Advanced Classes & Objects in PHP",
    desc: "Research and implementation covering constructors, destructors, and advanced object composition patterns in PHP OOP.",
    tags: ["PHP", "OOP", "Constructors"],
  },
  {
    file: "BigDataOverview.md",
    lang: "Research",
    title: "Overview of Big Data & Business Analytics",
    desc: "Group report tracing the origin and evolution of business analytics, from early reporting tools to modern data-driven decision-making.",
    tags: ["Research", "Presentation"],
  },
];

export interface Skill {
  name: string;
  icon: IconType;
  color: string;
}

export const skills: Skill[] = [
  { name: "C#", icon: SiSharp, color: "#9B4F96" },
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "OOP Design", icon: Braces, color: "#f2a93b" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "HTML/CSS", icon: SiHtml5, color: "#E34F26" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
  { name: "VS Code", icon: SiVsco, color: "#007ACC" },
  { name: "WordPress", icon: SiWordpress, color: "#21759B" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "GitHub Copilot", icon: SiGithub, color: "#181717" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Figma", icon: SiFigma, color: "#F05032" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20" }
];