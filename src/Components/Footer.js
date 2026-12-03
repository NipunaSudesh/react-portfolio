import React from "react";
import { FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full text-white">

      <div className="h-px w-full bg-gradient-to-r from-transparent via-designColor to-transparent" />

      <div className="mx-auto flex max-w-screen-xl items-center justify-between gap-4  py-4 text-sm text-gray-400">
        <p>
          &copy; {year} <span className="text-designColor">Nipuna Sudesh</span>. All rights reserved.
        </p>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-gray-200 ring-1 ring-white/10 transition duration-300 hover:-translate-y-0.5 hover:ring-designColor"
        >
          Top <FaArrowUp />
        </button>
      </div>
    </footer>
  );
}