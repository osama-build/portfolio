
import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

import {
  FiArrowUpRight,
  FiArrowDown,
  FiDownload,
} from "react-icons/fi";

// Core technologies.
const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "MongoDB",
];

// Development focus.
const developmentFocus = [
  "FRONTEND",
  "BACKEND",
  "DATABASES",
];

// Shared entrance animation.
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate w-full overflow-hidden bg-[#0B0D0C] text-[#F2F3EE]"
    >
      {/* Decorative background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(184,237,85,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(184,237,85,0.04) 1px, transparent 1px)",
          backgroundSize: "90px 90px",
        }}
      />

      {/* Main content container - matches Navbar */}
      <div className="relative z-10 mx-auto flex min-h-[530px] w-full max-w-7xl items-center px-5 py-12 sm:px-8 lg:px-12">

        {/* Centered hero content */}
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1 }}
          className="w-full text-center"
        >
          {/* Name and professional role */}
          <motion.div
            variants={fadeUp}
            className="mb-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
          >
            <span className="h-2 w-2 bg-[#B8ED55]" />

            <span className="font-tech text-[11px] uppercase tracking-[0.1em] text-[#B8ED55]">
              MUHAMMAD OSAMA
            </span>

            <span className="hidden h-px w-7 bg-[#455340] sm:block" />

            <span className="font-tech text-[10px] uppercase tracking-[0.06em] text-[#9CA59E]">
              Full STACK DEVELOPER
            </span>
          </motion.div>

          {/* Main headline */}
          {/* Responsive main headline */}
          <motion.h1
            variants={fadeUp}
            className="mx-auto w-full max-w-[1100px] font-tech text-[clamp(2rem,5.5vw,4.2rem)] font-semibold leading-[1.2] tracking-[-0.045em] break-words"
          >
            Building digital
            <br className="hidden sm:block" />

            <span className="text-[#B8ED55]">
              {" "}experiences
            </span>

            <br className="hidden sm:block" />

            that work
            <span className="text-[#B8ED55]">.</span>
          </motion.h1>

          {/* Professional introduction */}
          <motion.div
            variants={fadeUp}
            className="mx-auto mt-6 max-w-[1050px]"
          >
            <p className="text-[15px] font-medium leading-7 text-[#E7ECE5]">
              MERN Stack Developer building modern
              websites and full-stack web applications.
            </p>

            <p className="mt-3 text-[14px] leading-7 text-[#9CA59E]">
              I turn ideas into responsive websites and
              functional applications — combining clean
              interfaces, reliable backend logic, and
              practical problem-solving.
            </p>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              to="/work"
              className="group inline-flex min-h-[48px] items-center justify-center gap-3 bg-[#B8ED55] px-5 py-3 font-tech text-[11px] font-semibold text-[#0B0D0C] transition-colors hover:bg-[#D4FF82]"
            >
              EXPLORE MY WORK
              <FiArrowUpRight size={16} />
            </Link>

            <a
              href="/assets/Muhammad Osama update (1).pdf"
              download="Muhammad_Osama_CV.pdf"
              className="inline-flex min-h-[48px] items-center justify-center gap-3 border border-[#465145] px-5 py-3 font-tech text-[11px] text-[#F2F3EE] transition-colors hover:border-[#B8ED55] hover:text-[#B8ED55]"
            >
              DOWNLOAD CV
              <FiDownload size={15} />
            </a>
          </motion.div>

          {/* Development focus */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-4 gap-y-3"
          >
            <span className="font-tech text-[10px] tracking-[0.1em] text-[#718075]">
              DEVELOPMENT FOCUS
            </span>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {developmentFocus.map((item, index) => (
                <React.Fragment key={item}>
                  {index > 0 && (
                    <span className="h-1 w-1 rounded-full bg-[#B8ED55]" />
                  )}

                  <span className="font-tech text-[10px] text-[#C8D0C4]">
                    {item}
                  </span>
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom technology strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-4 border-t border-[#2D342F] px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="font-tech text-[10px] uppercase tracking-[0.1em] text-[#B8ED55]">
            CORE TECHNOLOGIES
          </span>

          {technologies.map((technology) => (
            <span
              key={technology}
              className="font-tech text-[11px] text-[#9CA59E]"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* About page link */}
        <Link
          to="/about"
          className="inline-flex shrink-0 items-center gap-2 font-tech text-[10px] text-[#B8ED55]"
        >
          DISCOVER MORE
          <FiArrowDown size={14} />
        </Link>
      </div>
    </section>
  );
}
