import React, { useEffect, useState } from 'react';
import { logo } from '../assets/index';
import { FiMenu } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { motion } from "framer-motion";

const iconVariants = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

export default function NavBar() {
  const [activeLink, setActiveLink] = useState('Home');
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const homeSection        = document.getElementById('Home');
      const aboutSection       = document.getElementById('AboutUs');
      const experienceSection  = document.getElementById('internExperience');
      const techSection        = document.getElementById('Technolohies');
      const projectsSection    = document.getElementById('projects');   // matches your section id
      const contactSection     = document.getElementById('ContectMe');

      // bail out if any section hasn't mounted yet
      if (
        !homeSection ||
        !aboutSection ||
        !experienceSection ||
        !techSection ||
        !projectsSection ||
        !contactSection
      ) return;

      const scrollPosition = window.scrollY + 200;

      if (scrollPosition >= contactSection.offsetTop) {
        setActiveLink('ContectMe');
      } else if (scrollPosition >= projectsSection.offsetTop) {
        setActiveLink('Projects');
      } else if (scrollPosition >= techSection.offsetTop) {
        setActiveLink('Technolohies');
      } else if (scrollPosition >= experienceSection.offsetTop) {
        setActiveLink('Experience');
      } else if (scrollPosition >= aboutSection.offsetTop) {
        setActiveLink('AboutUs');
      } else {
        setActiveLink('Home');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // run once on mount to set correct initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home',         href: '#Home',             key: 'Home' },
    { label: 'About',        href: '#AboutUs',           key: 'AboutUs' },
    { label: 'Experience',   href: '#internExperience',  key: 'Experience' },
    { label: 'Technologies', href: '#Technolohies',      key: 'Technolohies' },
    { label: 'Projects',     href: '#projects',          key: 'Projects' },
    { label: 'Contact',      href: '#ContectMe',         key: 'ContectMe' },
  ];

  const linkClass = (key) =>
    `text-xl tracking-wide cursor-pointer hover:text-designColor duration-300 ${
      activeLink === key ? 'text-red-500 underline' : 'text-blue-500'
    }`;

  return (
    <div className="shadow sticky top-0 z-50 bg-bodyColor border-b-[2px] border-b-black flex w-full h-20 mx-auto justify-between items-center font-normal">
      <div>
        <img src={logo} alt="logo" width="70" height="70" className="rounded-full logo" />
      </div>

      <div className="nav-links">
        {/* Desktop nav */}
        <ul className="items-center gap-10 hidden mdl:inline-flex">
          {navLinks.map(({ label, href, key }) => (
            <li key={key}>
              <a
                className={linkClass(key)}
                href={href}
                onClick={() => setActiveLink(key)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <span
          onClick={() => setShowMenu(!showMenu)}
          className="text-xl mdl:hidden bg-black w-10 h-10 inline-flex items-center justify-center rounded-full text-designColor cursor-pointer"
        >
          <FiMenu />
        </span>

        {/* Mobile menu */}
        {showMenu && (
          <div className="w-[80%] h-screen overflow-scroll absolute top-0 left-0 bg-gray-900 p-4 scrollbar-hide">
            <div className="flex flex-col gap-8 py-2 relative">
              <div>
                <img className="w-20 rounded-full" src={logo} alt="logo" />
                <p className="text-sm text-gray-400 mt-2">
                  Final-year Software Engineering undergraduate at the University of Kelaniya,
                  passionate about designing and maintaining scalable software solutions.
                  Experienced as an Intern Software Engineer at Prime Technologies Global (Pvt) Ltd.
                  Skilled in the MERN stack, with interests in web development and data science.
                </p>
              </div>

              <ul className="items-center gap-10 flex flex-col mdl:hidden">
                {navLinks.map(({ label, href, key }) => (
                  <li key={key}>
                    <a
                      className={linkClass(key)}
                      href={href}
                      onClick={() => {
                        setActiveLink(key);
                        setShowMenu(false);
                      }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="flex gap-4 items-center justify-center">
                <motion.span variants={iconVariants(1.5)} initial="initial" animate="animate" className="bannerIcon">
                  <a href="https://github.com/NipunaSudesh" target="_blank" rel="noopener noreferrer">
                    <FaGithub className="text-white" />
                  </a>
                </motion.span>
                <motion.span variants={iconVariants(2)} initial="initial" animate="animate" className="bannerIcon">
                  <a href="https://www.linkedin.com/in/nipuna-sudesh-27a1a8253" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin className="text-blue-500" />
                  </a>
                </motion.span>
                <motion.span variants={iconVariants(2.5)} initial="initial" animate="animate" className="bannerIcon">
                  <a href="https://web.facebook.com/nipuna.sudesh.52" target="_blank" rel="noopener noreferrer">
                    <FaFacebook className="text-red-400" />
                  </a>
                </motion.span>
              </div>

              <span
                onClick={() => setShowMenu(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-designColor duration-300 text-2xl cursor-pointer"
              >
                <IoMdClose />
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}