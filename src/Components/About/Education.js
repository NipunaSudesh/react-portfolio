import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaSchool } from 'react-icons/fa';

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

const card =
  'flex w-full flex-col gap-2 rounded-xl bg-black/25 p-3 ring-1 ring-white/10 transition duration-300 hover:ring-designColor/60';
const badge =
  'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-designColor/15 text-lg text-designColor';

const courses = [
  'Data Structures',
  'Algorithms',
  'Database Systems',
  'Web Technologies',
  'Software Architecture',
  'Net-Centric Applications',
  'Data Science',
];

const grades = [
  { subject: 'Combined Mathematics', grade: 'A' },
  { subject: 'Chemistry', grade: 'B' },
  { subject: 'Physics', grade: 'B' },
];

export default function Education() {
  return (
    <motion.div
      variants={list}
      initial="hidden"
      animate="show"
      className="flex w-full flex-wrap gap-2 "
    >
      {/* Degree */}
      <motion.div variants={item} className={card}>
        <div className="flex items-center gap-2.5">
          <span className={badge}><FaGraduationCap /></span>
          <div className="flex-1">
            <h3 className="font-bold leading-tight text-white">BSc (Hons) Software Engineering</h3>
            <p className="text-sm text-gray-300">University of Kelaniya · 2022 – 2026</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {courses.map((c) => (
            <span
              key={c}
              className="rounded-full bg-black/40 px-2 py-0.5 text-xs text-gray-300 ring-1 ring-white/10"
            >
              {c}
            </span>
          ))}
        </div>
      </motion.div>

      {/* A/L */}
      <motion.div variants={item} className={card}>
        <div className="flex items-center gap-2.5 ">
          <span className={badge}><FaSchool /></span>
          <div className="flex-1">
            <h3 className="font-bold leading-tight text-white">G.C.E. A/L (2020) · 2484193</h3>
            <p className="text-sm text-gray-300">St. Mary's College, Kegalle</p>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-2 ">
          {grades.map(({ subject, grade }) => (
            <li
              key={subject}
              className="flex items-center justify-between rounded-lg bg-black/30 px-2.5 py-1 text-sm"
            >
              <span className="text-gray-200">{subject}</span>
              <span className="font-bold text-designColor">{grade}</span>
            </li>
          ))}
          <li className="flex items-center justify-between rounded-lg bg-black/30 px-2.5 py-1 text-sm">
            <span className="text-gray-200">Z-Score</span>
            <span className="font-bold text-white">1.5348</span>
          </li>
        </ul>
      </motion.div>
    </motion.div>
  );
}