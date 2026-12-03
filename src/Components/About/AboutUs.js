import React, { useState } from 'react';
import { my } from '../../assets';
import Education from './Education';
import Experience from './SoftSkills';
import Skill from './Skill';
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
  { key: 'education',  label: 'Education',           Component: Education },
  { key: 'skills',     label: 'Professional Skills', Component: Skill },
  { key: 'experience', label: 'Soft Skills',         Component: Experience },
];

const highlights = [
  'University of Kelaniya',
  'MERN',
  'Next.js',
  'Laravel',
  'Vue.js',
];

export default function AboutUs() {
  const [activeTab, setActiveTab] = useState('education');
  const ActiveComponent = tabs.find((t) => t.key === activeTab).Component;

  return (
    <section
      id="AboutUs"
      className="w-full pt-20 pb-20 flex flex-col lgl:flex-row items-center lgl:items-start gap-10 lgl:gap-8 border-b-[2px] border-b-black"
    >

      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -60 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full lgl:w-1/3 flex justify-center lgl:sticky lgl:top-28"
      >
        <div className="relative">
          <div className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[5%] border-2 border-designColor/60" />
          <img
            className="relative z-10 object-cover rounded-[5%] w-[280px] h-[380px] sm:w-[300px] sm:h-[400px] lgl:w-[420px] lgl:h-[560px] shadow-2xl shadow-black/50"
            alt="Nipuna Sudesh"
            src={my}
          />
        </div>
      </motion.div>

  
      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: 60 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full lgl:w-2/3 flex flex-col gap-4 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#484c56] to-[#23272b] ring-1 ring-white/10 shadow-shadowOne"
      >
        <div className="flex flex-col gap-2">
          <h1 className="text-5xl sm:text-6xl font-bold text-white text-center lgl:text-left">
            About me
          </h1>

      <div className="flex flex-col gap-1 text-center lgl:text-left">
            <p className="max-w-2xl text-lg leading-relaxed tracking-wide text-blue-100/90">
            I am a Software Engineering graduate with experience in full-stack development using
            MERN, Next.js, Laravel, and Vue.js.
          </p>
          <p className="max-w-2xl leading-relaxed tracking-wide text-gray-300">
            I have worked on academic and industry projects, focusing on building responsive,
            scalable, and user-friendly web applications while continuously improving my technical
            skills.
          </p>
      </div>

          {/* <ul className="flex flex-wrap gap-2">
            {highlights.map((item) => (
              <li
                key={item}
                className="rounded-full bg-black/30 px-3 py-1 text-sm text-gray-200 ring-1 ring-white/10"
              >
                {item}
              </li>
            ))}
          </ul> */}
        </div>

        {/* Segmented tabs */}
        <div
          role="tablist"
          aria-label="About sections"
          className="grid grid-cols-1 sm:grid-cols-3 gap-1 rounded-2xl bg-black/30 p-1 ring-1 ring-white/10"
        >
          {tabs.map(({ key, label }) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(key)}
                className={`relative rounded-xl px-4 py-3 text-lg font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-designColor ${
                  active ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="about-tab-pill"
                    className="absolute inset-0 rounded-xl bg-white/10 ring-1 ring-designColor/60"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <ActiveComponent />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}