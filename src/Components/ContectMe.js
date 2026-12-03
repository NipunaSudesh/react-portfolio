import React from "react";
import { contactImg, cv } from "../assets/index";
import {
  FaLinkedin,
  FaFacebook,
  FaGithub,
  FaEnvelope,
  FaPhoneAlt,
  FaDownload,
} from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import SendEmail from "./SendEmail";

const socials = [
  {
    href: "https://github.com/NipunaSudesh",
    Icon: FaGithub,
    label: "GitHub",
    color: "text-white",
    duration: 1.5,
  },
  {
    href: "https://www.linkedin.com/in/nipuna-sudesh-27a1a8253/",
    Icon: FaLinkedin,
    label: "LinkedIn",
    color: "text-blue-500",
    duration: 2,
  },
  {
    href: "https://web.facebook.com/nipuna.sudesh.52",
    Icon: FaFacebook,
    label: "Facebook",
    color: "text-red-400",
    duration: 2.5,
  },
];

const contacts = [
  {
    href: "tel:+94766521915",
    Icon: FaPhoneAlt,
    label: "Phone",
    value: "+94 766 521 915",
  },
  {
    href: "mailto:nipunasudesh2000@gmail.com",
    Icon: FaEnvelope,
    label: "Email",
    value: "nipunasudesh2000@gmail.com",
  },
];

const iconVariants = (duration) => ({
  initial: { y: -3 },
  animate: {
    y: [3, -3],
    transition: {
      duration,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const iconBase =
  "flex h-10 w-10 items-center justify-center rounded-full bg-black text-xl ring-1 ring-white/10 transition duration-300 hover:ring-designColor";

export default function ContectMe() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="ContectMe"
      className="relative isolate w-full overflow-hidden border-b-2 border-b-black py-8 sm:py-10"
    >

      <div className="pointer-events-none absolute -top-24 right-0 -z-10 h-72 w-72 rounded-full bg-designColor/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />


      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-7 flex flex-col items-center gap-2 text-center"
      >
        <h1 className="text-3xl font-bold text-white sm:text-4xl lgl:text-5xl">
          Let's{" "}
          <span className="bg-gradient-to-r from-designColor to-orange-400 bg-clip-text text-transparent">
            work together
          </span>
        </h1>

        <p className="max-w-xl text-sm text-gray-400 sm:text-base">
          Have a project, an opening, or a question? Send a message and I'll
          reply soon.
        </p>
      </motion.div>

<div className="flex w-full flex-col items-stretch gap-5 lgl:flex-row lgl:gap-5">
        <motion.div
          initial={{ opacity: 0, x: reduceMotion ? 0 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex w-full flex-col gap-4 rounded-3xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur-sm lgl:w-[35%] lgl:p-5"
        >
    
          <div className="relative">
            <div className="absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-tr from-designColor/30 to-sky-500/20 blur-xl" />

            <img
              src={contactImg}
              alt="Nipuna Sudesh"
              className="h-48 w-full rounded-2xl object-cover shadow-xl shadow-black/40 sm:h-52"
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400 ring-1 ring-emerald-500/30">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to opportunities
            </span>

            <div className="flex flex-col gap-1">
              <h3 className="text-2xl font-bold text-white">
                Nipuna Sudesh
              </h3>

              <p className="text-base text-gray-300">
                Associate Software Engineer
              </p>

              <p className="text-sm leading-relaxed text-gray-400">
                Software Engineering graduate building full-stack apps with
                MERN, Next.js, Laravel and Vue.js.
              </p>
            </div>
          </div>

  
          <ul className="flex w-full flex-col items-start gap-2">
            {contacts.map(({ href, Icon, label, value }) => (
              <li key={label} className="w-full">
                <a
                  href={href}
                  className="group flex w-full items-center justify-start gap-3 rounded-xl bg-black/30 px-3 py-2 text-left ring-1 ring-white/10 transition duration-300 hover:ring-designColor"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-designColor/15 text-designColor transition group-hover:bg-designColor group-hover:text-white">
                    <Icon />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-xs text-gray-400">
                      {label}
                    </span>
                    <span className="block truncate text-sm text-gray-100">
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>


          <div className="flex flex-col gap-2">
            <h3 className="text-sm text-gray-400">Find me in</h3>

            <div className="flex gap-3">
              {socials.map(({ href, Icon, label, color, duration }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  variants={iconVariants(duration)}
                  initial="initial"
                  animate={reduceMotion ? undefined : "animate"}
                  className={`${iconBase} ${color}`}
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </div>

  
          <a
            href={cv}
            download
            className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm text-white ring-1 ring-white/10 transition duration-300 hover:-translate-y-0.5 hover:bg-designColor hover:ring-designColor"
          >
            <FaDownload />
            Download CV
          </a>
        </motion.div>

         <div className="flex w-full min-w-0 lgl:w-[65%]">
  <SendEmail />
</div>

      </div>
    </section>
  );
}
