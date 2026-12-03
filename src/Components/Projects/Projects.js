import React from "react";
import ProjectCard from "./ProjectCard";
import { skinora, tt, user, petShop, mobile, weather, research, hive, Thesis, lankaPulse, nexaWeather } from "../../assets";
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const projects = [
  {
    title: "LankaPulse AI – AI News Intelligence Platform",
    des: "Developed a full-stack AI-powered news aggregation and intelligence platform focused on Sri Lankan news. Features automated news collection, AI-based classification and scoring, duplicate detection, Sinhala and English support, and an admin dashboard. Built with Next.js and Laravel, integrating external news APIs, TiDB Cloud, and automated publishing workflows.",
    src: lankaPulse,
    git: "https://github.com/NipunaSudesh/LankaPulse-AI",
    live: "https://lanka-pulse-ai.vercel.app/",
    tech: [
      "Next.js",
      "Laravel 12",
      "PHP",
      "MySQL",
      "TiDB Cloud",
      "AI Integration",
      "REST APIs",
      "GitHub Actions",
    ],
  },
  {
    title: "Skiora – E-Commerce Platform",
    des: "Built a secure multi-role e-commerce platform with JWT authentication, role-based access control, and full CRUD operations using React, Node.js, Express, and MongoDB. Focused on security, scalability, and responsive UI.",
    src: skinora,
    git: "https://github.com/NipunaSudesh/SkinOra-React",
    live: "https://skinora-react.vercel.app/",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
  },
  {
    title: "HIVE – Collaborative Study Platform",
    des: "Developed a microservices-based study platform with real-time chat, AI-powered learning (RAG), GPA tracking, and resource sharing using React, Node.js, FastAPI, and Docker.",
    src: hive,
    git: "https://github.com/Nebula-Hive/hive-collaborative-study-platform",
    tech: ["React", "Node.js", "FastAPI", "MongoDB", "Firebase", "Docker"],
  },
  {
    title: "Nexa Weather – Weather-Based Travel & Living Place Ranking",
    des: "Developed a responsive weather application that helps users compare locations and identify suitable places for travel and living. Integrated OpenWeatherMap APIs for real-time weather data and forecasts, implemented Auth0 authentication, and used Recharts for data visualization. Built with Next.js and optimized API requests through caching.",
    src: nexaWeather,
    git: "https://github.com/NipunaSudesh/Nexa-weather",
    live: "https://nexa-weather.vercel.app/",
    tech: [
      "Next.js",
      "TypeScript",
      "OpenWeatherMap API",
      "Auth0",
      "Recharts",
      "Caching",
    ],
  },
  {
    title: "Comparative Study on Front-End Frameworks",
    des: "Conducted an in-depth comparative research study on modern front-end frameworks, evaluating performance, security, development complexity, scalability, and carbon efficiency in client-side web applications. The study is supported by a full-stack implementation featuring a Node.js and Express.js backend, MongoDB database for data persistence, and Cloudinary for efficient media and file storage. A live demo was developed to validate findings using real-world usage and performance metrics.",
    src: research,
    git: "https://github.com/NipunaSudesh/SkinOra-Vue",
    // live: "https://skinora-react.netlify.app",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Cloudinary"],
    research: Thesis,
  },
  {
    title: "Mobile Store Management System",
    des: "Designed and developed a full-stack MERN e-commerce platform featuring JWT-based authentication, role-based admin dashboard, secure REST APIs, and complete CRUD operations for products and users. Focused on scalability, clean architecture, and responsive UI design.",
    src: mobile,
    git: "https://github.com/NipunaSudesh/Mobile-Store-Management-System",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
  },
  {
    title: "Weather App",
    des: "Built a responsive weather application using React, Vite, and Tailwind CSS. Integrated the OpenWeather API to deliver real-time weather data, city-based search, and multi-day forecasts with optimized performance and clean UI.",
    src: weather,
    git: "https://github.com/NipunaSudesh/Weather-App",
    live: "https://weather-app-kohl-two-41.vercel.app/",
    tech: ["React", "Vite", "Tailwind CSS", "OpenWeather API"],
  },
  {
    title: "Pet Equipment Store",
    des: "Developed a full-stack e-commerce system with secure RESTful APIs, user authentication, and PostgreSQL database integration. Implemented product management, order handling, and a user-friendly shopping experience.",
    src: petShop,
    git: "https://github.com/bhashana99/petShop",
    tech: ["React", "Spring Boot", "PostgreSQL"],
  },
  {
    title: "Table Tennis Equipment Store",
    des: "Created a PHP-based e-commerce platform with user authentication, shopping cart functionality, order processing, and MySQL database integration. Emphasized backend logic, data consistency, and usability.",
    src: tt,
    git: "https://github.com/NipunaSudesh/table-tennis-equipment-store",
    tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "User Management System",
    des: "Implemented a full-stack CRUD-based user management system using React and Spring Boot. Designed REST APIs for efficient data handling and integrated PostgreSQL for persistent storage.",
    src: user,
    git: "https://github.com/NipunaSudesh/UserManagementSystem-backend",
    tech: ["React", "Spring Boot", "PostgreSQL"],
  },
];

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="w-full pt-12 pb-4">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex flex-col items-center gap-3 text-center"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-white">
          Software Engineering Projects
        </h2>
        <p className="max-w-2xl text-sm text-gray-300">
          {projects.length} projects demonstrating full-stack development, authentication, APIs,
          and modern frameworks. Drag, swipe or use the arrows to browse.
        </p>
        <a
          href="https://github.com/NipunaSudesh"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-designColor hover:text-designColor focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-designColor"
        >
          <FaGithub /> More on GitHub
        </a>
      </motion.div>


      <div
        className="w-full px-4 pb-10"
        style={{
          "--swiper-pagination-color": "#f87171",
          "--swiper-pagination-bullet-inactive-color": "#4b5563",
          "--swiper-pagination-bullet-inactive-opacity": "1",
          "--swiper-pagination-bullet-size": "8px",
          "--swiper-pagination-bullet-horizontal-gap": "5px",
          "--swiper-navigation-color": "#f87171",
          "--swiper-navigation-size": "20px",
        }}
      >
        <Swiper
          modules={[Navigation, Pagination, A11y, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          grabCursor
          navigation
          pagination={{ clickable: true, dynamicBullets: true }}
          autoplay={
            reduceMotion
              ? false
              : { delay: 4500, pauseOnMouseEnter: true, disableOnInteraction: false }
          }
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
          }}
          className="!pb-12"
        >
          {projects.map((project, index) => (
            <SwiperSlide key={index} className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="w-full sm:w-[370px] lg:w-[400px] mx-auto"
              >
                <ProjectCard {...project} />
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}