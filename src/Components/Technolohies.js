import React from "react";
import { motion, useReducedMotion } from "framer-motion";

import { FaReact, FaNode, FaJava, FaBootstrap, FaHtml5, FaCss3 } from "react-icons/fa";
import { FaPhp, FaVuejs, FaAngular, FaLaravel } from "react-icons/fa6";
import { SiExpress, SiMongodb, SiMysql, SiPostman, SiNextdotjs, SiC } from "react-icons/si";
import { BiLogoPostgresql, BiLogoSpringBoot } from "react-icons/bi";
import { RiTailwindCssFill } from "react-icons/ri";
import { AiOutlineJavaScript } from "react-icons/ai";
import {  SiTypescript,  SiAuth0,  SiVercel,  SiRender,  SiSocketdotio,  SiGit,  SiGithub,  SiGithubactions,} from "react-icons/si";

const technologies = [
  { name: "React", Icon: FaReact, color: "text-cyan-400", duration: 2.5 },
  { name: "Next.js", Icon: SiNextdotjs, color: "text-white", duration: 3 },
  { name: "Vue.js", Icon: FaVuejs, color: "text-green-500", duration: 3.5 },
  { name: "Angular", Icon: FaAngular, color: "text-red-600", duration: 4 },
  { name: "Node.js", Icon: FaNode, color: "text-green-500", duration: 4.5 },
  { name: "Express", Icon: SiExpress, color: "text-white", duration: 2 },
  { name: "MongoDB", Icon: SiMongodb, color: "text-green-400", duration: 2.5 },
  { name: "MySQL", Icon: SiMysql, color: "text-white", duration: 3 },
  { name: "PostgreSQL", Icon: BiLogoPostgresql, color: "text-cyan-300", duration: 3.5 },
  { name: "PHP", Icon: FaPhp, color: "text-blue-400", duration: 4 },
  { name: "Laravel", Icon: FaLaravel, color: "text-red-500", duration: 2 },
  { name: "Java", Icon: FaJava, color: "text-cyan-400", duration: 2.5 },
  { name: "Spring Boot", Icon: BiLogoSpringBoot, color: "text-green-500", duration: 3 },
  { name: "C", Icon: SiC, color: "text-blue-400", duration: 3.5 },
  { name: "HTML5", Icon: FaHtml5, color: "text-orange-500", duration: 4 },
  { name: "CSS3", Icon: FaCss3, color: "text-blue-500", duration: 2 },
  { name: "JavaScript", Icon: AiOutlineJavaScript, color: "text-black bg-yellow-300 rounded", duration: 2.5 },
  { name: "TypeScript", Icon: SiTypescript, color: "text-blue-500", duration: 3 },
  { name: "Bootstrap", Icon: FaBootstrap, color: "text-purple-500", duration: 3 },
  { name: "Tailwind CSS", Icon: RiTailwindCssFill, color: "text-cyan-300", duration: 3.5 },
  { name: "Postman", Icon: SiPostman, color: "text-orange-500", duration: 4 },

  // Authentication and real-time communication
  { name: "Auth0", Icon: SiAuth0, color: "text-orange-400", duration: 2.5 },
  { name: "Socket.io", Icon: SiSocketdotio, color: "text-white", duration: 3 },

  // Deployment platforms
  { name: "Vercel", Icon: SiVercel, color: "text-white", duration: 3.5 },
  { name: "Render", Icon: SiRender, color: "text-purple-400", duration: 4 },

  // Development tools and CI/CD
  { name: "Git", Icon: SiGit, color: "text-orange-500", duration: 2 },
  { name: "GitHub", Icon: SiGithub, color: "text-white", duration: 2.5 },
  { name: "GitHub Actions", Icon: SiGithubactions, color: "text-blue-400", duration: 3 },
];

export default function Technolohies() {
  const reduceMotion = useReducedMotion();

  const iconVariants = (duration) => ({
    initial: { y: -10 },
    animate: {
      y: [10, -10],
      transition: {
        duration,
        ease: "linear",
        repeat: Infinity,
        repeatType: "reverse",
      },
    },
  });

  return (
    <section id="Technolohies" className="w-full pb-20 border-b-[2px] border-b-black">
      <div className="flex flex-col gap-14">


        <h1 className="relative flex justify-center items-center mt-10 text-6xl font-bold text-white">
          Technologies
          <span className="absolute -bottom-5 left-1/2 h-1 w-16 -translate-x-1/2 rounded-full bg-designColor" />
        </h1>

        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -100 }}
          transition={{ duration: 2 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {technologies.map(({ name, Icon, color, duration }) => (
<motion.div
  key={name}
  title={name}
  variants={iconVariants(duration)}
  initial="initial"
  animate={reduceMotion ? undefined : "animate"}
  whileHover={{ scale: 1.12, zIndex: 50 }}
  className="group relative cursor-pointer border-neutral-800 p-4 rounded-2xl border-4 transition-colors duration-300 hover:border-designColor"
>
  <Icon className={`text-6xl ${color}`} />

  <span
    className="absolute left-1/2 top-full mt-2 -translate-x-1/2
    whitespace-nowrap rounded-md bg-gray-900 px-3 py-2
    text-xs font-medium text-white opacity-0 invisible
    group-hover:opacity-100 group-hover:visible
    transition-all duration-200 pointer-events-none z-50
    shadow-lg ring-1 ring-white/10"
  >
    {name}
  </span>
</motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}