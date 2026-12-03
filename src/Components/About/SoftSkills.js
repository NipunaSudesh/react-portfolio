import React from 'react';
import { motion } from 'framer-motion';
import {
  FaUsers, FaPuzzlePiece, FaClock, FaSyncAlt,
  FaLightbulb, FaSearch, FaBalanceScale,
} from 'react-icons/fa';

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const softSkills = [
  { Icon: FaUsers, text: 'Teamwork and collaboration' },
  { Icon: FaPuzzlePiece, text: 'Problem-solving and analytical thinking' },
  { Icon: FaClock, text: 'Time management and organization' },
  { Icon: FaSyncAlt, text: 'Adaptability and willingness to learn' },
  { Icon: FaLightbulb, text: 'Creativity and innovation' },
  { Icon: FaSearch, text: 'Critical thinking and attention to detail' },
  { Icon: FaBalanceScale, text: 'Professional ethics and responsibility' },
];

export default function SoftSkills() {
  return (
    <motion.div
      variants={list}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 lgl:grid-cols-2 gap-2"
    >
      {softSkills.map(({ Icon, text }, i) => (
        <motion.div
          key={text}
          variants={item}
          className={`flex items-center gap-2 rounded-2xl bg-black/25 px-3 py-2 ring-1 ring-white/10 transition duration-300 hover:-translate-y-0.5 hover:ring-designColor/60 ${
            i === softSkills.length - 1 ? 'lgl:col-span-2' : ''
          }`}
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-designColor/15 text-xl text-designColor">
            <Icon />
          </span>
          <p className="font-medium mt-1 leading-snug text-gray-100">{text}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}