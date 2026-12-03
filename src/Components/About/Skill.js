import React from 'react';
import { motion } from 'framer-motion';
import {
  FaUsers, FaPuzzlePiece, FaClock, FaSyncAlt,
  FaLightbulb, FaSearch, FaBalanceScale,
} from 'react-icons/fa';

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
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
      className="grid grid-cols-1 md:grid-cols-2 gap-2"
    >
      {softSkills.map(({ Icon, text }, i) => (
        <motion.div
          key={text}
          variants={item}
          className={`flex items-center gap-2.5 rounded-xl bg-black/25 px-3 py-2 ring-1 ring-white/10 transition duration-300 hover:ring-designColor/60 ${
            i === softSkills.length - 1 ? 'md:col-span-2' : ''
          }`}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-designColor/15 text-base text-designColor">
            <Icon />
          </span>
          <p className="text-sm font-medium mt-1 leading-snug text-gray-100">{text}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}