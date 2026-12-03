import React, { useEffect, useState } from 'react';
import { logo } from '../assets/index';
import { FiMenu } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

const navLinks = [
  { label: 'Home',         id: 'Home',             key: 'Home' },
  { label: 'About',        id: 'AboutUs',          key: 'AboutUs' },
  { label: 'Experience',   id: 'internExperience', key: 'Experience' },
  { label: 'Technologies', id: 'Technolohies',     key: 'Technolohies' },
  { label: 'Projects',     id: 'projects',         key: 'Projects' },
  { label: 'Contact',      id: 'ContectMe',        key: 'ContectMe' },
];

const socials = [
  { href: "https://github.com/NipunaSudesh", Icon: FaGithub, label: "GitHub", color: "hover:text-white" },
  { href: "https://www.linkedin.com/in/nipuna-sudesh-27a1a8253", Icon: FaLinkedin, label: "LinkedIn", color: "hover:text-blue-400" },
  { href: "https://web.facebook.com/nipuna.sudesh.52", Icon: FaFacebook, label: "Facebook", color: "hover:text-blue-500" },
];

export default function NavBar() {
  const [activeLink, setActiveLink] = useState('Home');
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      const position = window.scrollY + 200;
      let current = navLinks[0].key;

      navLinks.forEach(({ id, key }) => {
        const el = document.getElementById(id);
        if (el && position >= el.offsetTop) current = key;
      });

      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = navLinks[navLinks.length - 1].key;
      }
      setActiveLink(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!showMenu) return;
    const onKey = (e) => e.key === 'Escape' && setShowMenu(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [showMenu]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full h-20 mx-auto flex justify-between items-center border-b transition-all duration-300 ${
          scrolled
            ? 'bg-bodyColor/80 backdrop-blur-md border-white/10 shadow-lg shadow-black/30'
            : 'bg-bodyColor border-black'
        }`}
      >
        <a href="#Home" aria-label="Go to top">
          <img
            src={logo}
            alt="logo"
            width="56"
            height="56"
            className="rounded-full ring-2 ring-white/10 hover:ring-designColor transition duration-300"
          />
        </a>

        <nav aria-label="Main">
          <ul className="items-center gap-8 hidden mdl:inline-flex">
            {navLinks.map(({ label, id, key }) => {
              const active = activeLink === key;
              return (
                <li key={key} className="relative">
                  <a
                    href={`#${id}`}
                    onClick={() => setActiveLink(key)}
                    className={`block py-2 text-lg tracking-wide transition-colors duration-300 ${
                      active ? 'text-white' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {label}
                  </a>
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[3px] rounded-full bg-designColor"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>


          <button
            onClick={() => setShowMenu(true)}
            aria-label="Open menu"
            aria-expanded={showMenu}
            className="mdl:hidden w-11 h-11 inline-flex items-center justify-center rounded-full bg-black text-xl text-designColor ring-1 ring-white/10 hover:ring-designColor transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-designColor"
          >
            <FiMenu />
          </button>
        </nav>

        <motion.div
          style={{ scaleX: progress }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-designColor"
        />
      </header>

      <AnimatePresence>
        {showMenu && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMenu(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm mdl:hidden"
            />
            <motion.aside
              key="drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="fixed top-0 left-0 z-[70] h-full w-[85%] max-w-sm overflow-y-auto bg-gray-900 p-6 shadow-2xl mdl:hidden"
            >
              <button
                onClick={() => setShowMenu(false)}
                aria-label="Close menu"
                className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-designColor transition-colors"
              >
                <IoMdClose />
              </button>

              <div className="flex flex-col gap-8 pt-2">
                <div>
                  <img className="w-20 rounded-full ring-2 ring-white/10" src={logo} alt="logo" />
                  <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                    Final-year Software Engineering undergraduate at the University of Kelaniya,
                    passionate about designing and maintaining scalable software solutions.
                    Experienced as an Intern Software Engineer at Prime Technologies Global (Pvt) Ltd.
                    Skilled in the MERN stack, with interests in web development and data science.
                  </p>
                </div>

                <ul className="flex flex-col gap-1">
                  {navLinks.map(({ label, id, key }, i) => {
                    const active = activeLink === key;
                    return (
                      <motion.li
                        key={key}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + i * 0.04 }}
                      >
                        <a
                          href={`#${id}`}
                          onClick={() => {
                            setActiveLink(key);
                            setShowMenu(false);
                          }}
                          className={`flex items-center gap-3 rounded-lg px-3 py-3 text-xl transition-colors ${
                            active
                              ? 'bg-white/5 text-white'
                              : 'text-gray-400 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <span
                            className={`h-6 w-1 rounded-full transition-colors ${
                              active ? 'bg-designColor' : 'bg-transparent'
                            }`}
                          />
                          {label}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>

                <div className="flex gap-3 items-center">
                  {socials.map(({ href, Icon, label, color }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={`h-11 w-11 inline-flex items-center justify-center rounded-full bg-black text-xl text-gray-400 ring-1 ring-white/10 transition hover:-translate-y-0.5 ${color}`}
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}