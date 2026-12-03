import React, { useEffect, useState } from 'react';
import { FaLinkedin, FaFacebook, FaReact, FaNodeJs, FaGithub } from "react-icons/fa";
import { SiLaravel, SiNextdotjs } from "react-icons/si";
import { myProfile } from '../assets/index';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";

const ROLES = [
//   'Junior Software Engineer',
  'Associate Software Engineer',
  'Full Stack Developer',
];

const socials = [
  { href: 'https://github.com/NipunaSudesh', Icon: FaGithub, label: 'GitHub', color: 'text-white', duration: 1.5 },
  { href: 'https://www.linkedin.com/in/nipuna-sudesh-27a1a8253/', Icon: FaLinkedin, label: 'LinkedIn', color: 'text-blue-500', duration: 2 },
  { href: 'https://web.facebook.com/nipuna.sudesh.52', Icon: FaFacebook, label: 'Facebook', color: 'text-red-400', duration: 2.5 },
];

const skills = [
  { Icon: FaReact, label: 'React', color: 'text-blue-500', duration: 1.5 },
  { Icon: FaNodeJs, label: 'Node.js', color: 'text-yellow-400', duration: 2 },
  { Icon: SiLaravel, label: 'Laravel', color: 'text-red-500', duration: 3.5 },
  { Icon: SiNextdotjs, label: 'Next.js', color: 'text-white', duration: 4 },
];

const iconVariants = (duration) => ({
  initial: { y: -6 },
  animate: {
    y: [6, -6],
    transition: { duration, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' },
  },
});

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const iconBase =
  'flex h-12 w-12 items-center justify-center rounded-full bg-black text-2xl ring-1 ring-white/10 transition duration-300';

function useTypewriter(words, typeMs = 70, deleteMs = 35, holdMs = 1600) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    let timeout;

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), holdMs);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? deleteMs : typeMs
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typeMs, deleteMs, holdMs]);

  return text;
}

export default function Home() {
  const role = useTypewriter(ROLES);
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 150, damping: 20 });

  const onMove = (e) => {
    if (reduceMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (

    <section
      id="Home"
      className="relative isolate w-full min-h-[calc(100vh-5rem)] flex flex-col lgl:flex-row items-center justify-center gap-10 lgl:gap-8 py-6 border-b-[2px] border-b-black overflow-hidden"
    >
  
      <div className="pointer-events-none absolute -top-24 -left-24 -z-10 h-80 w-80 rounded-full bg-designColor/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 -z-10 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />


      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="w-full lgl:w-[58%] flex flex-col gap-6"
      >
        <div className="flex flex-col gap-3">
          <motion.h1 variants={rise} className="text-5xl sm:text-6xl font-bold text-white leading-[1.1]">
            Hi, I'm <br />
            <span className="bg-gradient-to-r from-designColor to-orange-400 bg-clip-text text-transparent capitalize">
              Nipuna Sudesh
            </span>
          </motion.h1>

          <motion.h2
            variants={rise}
            aria-label={ROLES[0]}
            className="flex h-8 w-fit items-center gap-3 text-xl sm:text-2xl font-medium text-gray-200"
          >
            <span className="h-[3px] w-10 rounded-full bg-designColor" />
            <span>
              {role}
              <span className="ml-0.5 inline-block w-[2px] h-6 align-middle bg-designColor animate-pulse" />
            </span>
          </motion.h2>

          <motion.div variants={rise} className="flex max-w-2xl flex-col gap-0 text-gray-300 leading-relaxed">
            <p>
              I am a recent Software Engineering graduate from the University of Kelaniya with hands-on
              experience in building full-stack web applications using MERN, Next.js, Laravel, and Vue.js.
            </p>
            <p>
              I completed an internship at Prime Technologies Global (Pvt) Ltd, where I contributed to
              real-world production systems by working on development, testing, debugging, and performance
              optimization.
            </p>
            <p>
              I am passionate about designing scalable systems, building secure REST APIs, and developing
              modern responsive web applications using frameworks like Next.js. I enjoy learning new
              technologies and solving real-world problems through clean and efficient code.
            </p>
          </motion.div>
        </div>

     
        <motion.div variants={rise} className="flex flex-col sm:flex-row gap-4">
          <div className="rounded-2xl bg-white/5 px-4 py-2 ring-1 ring-white/10 backdrop-blur-sm">
            <h3 className="mb-2 text-sm font-titleFont text-gray-400">Find me in</h3>
            <div className="flex gap-3">
              {socials.map(({ href, Icon, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`${iconBase} ${color} hover:-translate-y-1 hover:ring-designColor`}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white/5 px-4 py-2 ring-1 ring-white/10 backdrop-blur-sm">
            <h3 className="mb-2 text-sm font-titleFont text-gray-400">Best skill on</h3>
            <div className="flex gap-3">
              {skills.map(({ Icon, label, color, duration }) => (
                <motion.span
                  key={label}
                  title={label}
                  variants={iconVariants(duration)}
                  initial="initial"
                  animate={reduceMotion ? undefined : 'animate'}
                  className={`${iconBase} ${color}`}
                >
                  <Icon />
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>


      <div className="w-full lgl:w-[42%] flex justify-center items-center">
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6, ease: 'easeOut' }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={{ perspective: 900 }}
          className="relative"
        >
          <motion.div style={reduceMotion ? undefined : { rotateX, rotateY }} className="relative">

            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-designColor/30 to-sky-500/20 blur-2xl" />
            <div className="absolute inset-0 translate-x-3 translate-y-3 lgl:translate-x-5 lgl:translate-y-5 rounded-2xl border-2 border-designColor/60" />

            <img
              src={myProfile}
              alt="Nipuna Sudesh"
              className="relative z-10 aspect-[7/10] h-[300px] sm:h-[400px] lgl:h-[min(68vh,560px)] w-auto rounded-2xl object-cover shadow-2xl shadow-black/50"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}