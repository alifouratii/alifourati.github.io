import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import gratiEcommerceImg from "@/public/gratis.png";
import erpSystemImg from "@/public/comptanova.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
  title: "Software Engineering and Decision Informatics",
  location: "Sfax, Tunisia",
  description:
    "Pursuing an engineering degree at IIT (Institut International de Technologie), focused on software development, data-driven decision systems, and full-stack technologies.",
  icon: React.createElement(LuGraduationCap),
  date: "2022 – 2025",
}
,
  {
  title: "Instructor – Training Center",
  location: "Sfax, Tunisia",
  description:
    "Taught Computer Science topics including Python, Java, Scratch, and Microsoft Office suite. Designed engaging curricula, guided students individually, and led interactive workshops to foster teamwork and practical skills.",
  icon: React.createElement(CgWorkAlt),
  date: "01/10/2023 – 01/06/2024",
}
,
  {
  title: "Web Developer – 01/06/2024 – Present",
  location: "Sfax, Tunisia",
  description:
    "Develop and maintain a modular ERP system for accounting workflows using React (TypeScript) and Spring Boot. Automate key financial processes, ensure scalability, and deliver production-ready features within an Agile Scrum environment.",
  icon: React.createElement(FaReact),
  date: "2024 – Present",
}
,
] as const;

export const projectsData = [
  {
  title: "ComptaNova ",
   description:
    "Design and develop a modular, scalable ERP system for accounting using React & Spring Boot. Automate financial workflows, and deliver production-ready features.",
  tags: ["React", "TypeScript", "Spring Boot", "Microservices", "CI/CD"],
  imageUrl: erpSystemImg, 
}
,
 {
  title: "Grati’s E-commerce",
  description:
    "Built a custom e-commerce website for Grati’s women’s clothing store using Laravel, MySQL, and Vue.js.",
  tags: ["Laravel", "PHP", "MySQL", "HTML", "CSS", "JavaScript", "Vue.js", "Bootstrap"],
  imageUrl: gratiEcommerceImg, 
}
,
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Git",
  "SQL",
  "Zustand",
  "AWS",
  "PostgreSQL",
  "Python",
  "Spring Boot",
  "Docker",
  "Deep Learning",
  "Machine Learning",
  "Data Structures & Algorithms",

] as const;
