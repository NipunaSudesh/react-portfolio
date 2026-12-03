import React, { useEffect, useState } from 'react';
import primelogo from '../../assets/images/primelogo.svg';
import { FaBriefcase } from "react-icons/fa";
import { motion, animate, useReducedMotion } from "framer-motion";

const stats = [
  { to: 5, prefix: '', suffix: '+', label: 'full-stack apps' },
  { to: 20, prefix: '~', suffix: '%', label: 'faster bug fixing' },
  { to: 4, prefix: '', suffix: '+', label: 'modules documented' },
];

function Counter({ to, prefix = '', suffix = '' }) {
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (reduceMotion) setValue(to);
  }, [reduceMotion, to]);

  useEffect(() => {
    if (!started || reduceMotion) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [started, reduceMotion, to]);

  return (
    <motion.span onViewportEnter={() => setStarted(true)} viewport={{ once: true }}>
      {prefix}{value}{suffix}
    </motion.span>
  );
}

const responsibilities = [
  "Developed, tested, and maintained software applications using modern programming languages and frameworks.",
  "Participated in code reviews, improving code quality and performance.",
  "Researched and integrated new technologies to optimize development practices.",
  "Created and maintained detailed project documentation for clear technical communication.",
  "Conducted testing and debugging to ensure software reliability and efficiency.",
  "Supported and enhanced existing applications through troubleshooting and updates.",
  "Demonstrated strong analytical thinking, adaptability, and teamwork in a dynamic development environment.",
];

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function InternExperience() {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };

  return (
    <section
      id="internExperience"
      className="w-full pt-20 pb-20 flex-col lgl:flex lgl:flex-row xl:gap-4 lgl:gap-4 border-b-[2px] border-b-black gap-4"
    >
      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        transition={{ duration: 0.5 }}
        onMouseMove={onMove}
        className="group relative w-full flex flex-col bg-dark p-10 lg:rounded-[40px] rounded-[5%] bg-gradient-to-r from-[#484c56] to-[#23272b] shadow-shadowOne"
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(350px circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.07), transparent 60%)',
          }}
        />

        <h1 className="relative flex justify-center items-center mt-10 text-6xl font-bold text-white mb-16">
          Experience
          <span className="absolute -bottom-6 left-1/2 h-1 w-16 -translate-x-1/2 rounded-full bg-designColor" />
        </h1>
        <h2 className="flex justify-start items-center text-3xl font-bold text-white">
          Intern Software Engineer
        </h2>
        <h4 className="flex justify-start items-center text-[18px] lg:text-xl font-bold text-white">
          Prime Technologies Global (Pvt) Ltd — Nov 2024 – May 2025 Colombo, Sri Lanka
        </h4>

        <h4 className="flex items-center justify-center gap-2 text-white mt-4 text-xl">
          <FaBriefcase className="text-yellow-400 text-2xl" />
          Key Responsibilities & Achievements
        </h4>

        <motion.ul
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="list-disc list-inside space-y-2 mt-6"
        >
          {responsibilities.map((text) => (
            <motion.li
              key={text}
              variants={item}
              whileHover={{ x: 6 }}
              className="hover:text-gray-100 transition-colors duration-300"
            >
              {text}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>


      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: 100 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col justify-center items-center gap-8 lg:rounded-[40px] rounded-[5%] shadow-shadowOne"
      >
        <img
          className="rounded-[5%] mt-10 lg:mt-0 px-10 mg:px-0 lgl:w-[580px] lgl:h-[150px] z-10"
          alt="primelogo"
          src={primelogo}
        />
        <div className="grid w-full grid-cols-3 gap-3 px-6 pb-6 lg:pb-0">
          {stats.map(({ to, prefix, suffix, label }) => (
            <div
              key={label}
              className="rounded-2xl bg-white/5 px-2 py-3 text-center ring-1 ring-white/10 transition duration-300 hover:ring-designColor/60"
            >
              <p className="text-3xl font-bold text-designColor">
                <Counter to={to} prefix={prefix} suffix={suffix} />
              </p>
              <p className="mt-1 text-xs text-gray-300">{label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}