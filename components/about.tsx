"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
  <p className="mb-3">
  {/* Présentation principale */}
  I’m an{" "}
  <span className="font-medium">
    Engineer in Software Engineering and Decision Informatics
  </span>{" "}
  with{" "}
  <span className="font-medium">one year of hands-on experience</span> in{" "}
  <span className="font-medium">full-stack web development</span>.{" "}
  <span className="italic">Curious and detail-oriented</span>, I love turning
  complex problems into intuitive and scalable digital solutions.
</p>

<p>
  {/* Focus technologique et vision */}
  My main stack is{" "}
  <span className="font-medium">React (TypeScript)</span> for modern,
  high-performance front-end development, and{" "}
  <span className="font-medium">Spring Boot</span> for building robust backend
  architectures. I’m passionate about{" "}
  <span className="font-medium">clean code, performance,</span> and{" "}
  <span className="font-medium">continuous learning</span> through real-world
  projects.{" "}
  <span className="italic">
    I’m also open to working with any programming language or framework
  </span>{" "}
  that helps create meaningful, high-quality software.
</p>


    </motion.section>
  );
}
