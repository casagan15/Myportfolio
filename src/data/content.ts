import { Project } from "../types";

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

export const skills: string[] = [
  "C#", "PHP", "MySQL", "OOP Design", "Git", "HTML/CSS", "JavaScript", "Problem Solving",
];
