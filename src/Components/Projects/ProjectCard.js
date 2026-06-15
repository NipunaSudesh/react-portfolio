import React from "react";
import { FaGithub, FaRocket, FaFilePdf } from "react-icons/fa";

export default function ProjectCard({
  title,
  des,
  src,
  git,
  live,
  tech = [],
  research,
}) {
  return (
    <div className="group relative w-full h-[320px] rounded-lg overflow-hidden">

      {/* IMAGE */}
      <img
        src={src}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* BOTTOM PREVIEW */}
      <div
        className="absolute bottom-0 w-full bg-black/60 p-3
        transition-transform duration-500
        group-hover:-translate-y-full"
      >
        <h3 className="text-white font-semibold text-sm">
          {title}
        </h3>
        <p className="text-gray-300 text-xs line-clamp-2">
          {des}
        </p>
      </div>

      {/* HOVER OVERLAY */}
      <div
        className="absolute inset-0 bg-black/90
        translate-y-full group-hover:translate-y-0
        transition-transform duration-500
        flex flex-col justify-end p-4"
      >
        <h3 className="text-white font-semibold text-lg mb-2">
          {title}
        </h3>

        <p className="text-gray-300 text-sm mb-3 max-h-[80px] overflow-y-auto">
          {des}
        </p>

        {/* TECH STACK */}
        <div className="flex flex-wrap gap-1 mb-3">
          {tech.map((item, i) => (
            <span
              key={i}
              className="text-[10px] px-2 py-[2px] rounded-full bg-white text-designColor"
            >
              {item}
            </span>
          ))}
        </div>

        {/* BUTTONS */}
        <div className="flex gap-2">
          
          {git && (
            <a
              href={git}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2
              py-2 text-xs rounded-md bg-designColor text-white hover:text-designColor hover:-translate-y-1 hover:bg-red-700"
            >
              <FaGithub />
              GitHub
            </a>
          )}

          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2
              py-2 text-xs rounded-md bg-lightText text-white hover:text-designColor hover:-translate-y-1 hover:bg-blue-700"
            >
              <FaRocket />
              Live
            </a>
          )}

          {research && (
            <a
              href={research}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:-translate-y-1 hover:bg-green-700 flex-1 flex items-center justify-center gap-2
              py-2 text-xs rounded-md bg-green-500 text-white hover:text-designColor"
            >
              <FaFilePdf />
              Paper
            </a>
          )}

        </div>
      </div>
    </div>
  );
}