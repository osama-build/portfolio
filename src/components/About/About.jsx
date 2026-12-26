
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

/**
 * ABOUT DATA
 */
const highlights = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive and user-friendly interfaces with React and modern CSS.",
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Developing REST APIs, authentication systems, and database-driven functionality.",
  },
  {
    number: "03",
    title: "Real-World Projects",
    description:
      "Working on full-stack applications and websites based on practical requirements.",
  },
];

/**
 * SHARED REVEAL ANIMATION
 */
const revealAnimation = {
  hidden: {
    opacity: 0,
    y: 24,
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

/**
 * ABOUT COMPONENT
 */
export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#0B0D0C] py-16 text-[#F2F3EE] sm:py-20 lg:py-24"
    >
      {/* Decorative background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(184,237,85,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(184,237,85,0.04) 1px, transparent 1px)",
          backgroundSize: "90px 90px",
        }}
      />

      {/* Main container - matches Navbar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* SECTION 1: Page label */}
        <div className="mb-10 flex items-center gap-3">
          <span className="h-2 w-2 bg-[#B8ED55]" />

          <span className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#B8ED55]">
            01 / ABOUT ME
          </span>

          <span className="h-px w-10 bg-[#455340]" />
        </div>

        {/* SECTION 2: Portrait and introduction */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* RIGHT COLUMN: Developer portrait
              Mobile: First
              Desktop: Right side */}
          {/* RIGHT COLUMN: Developer portrait */}
<motion.div
  initial={
    shouldReduceMotion
      ? false
      : { opacity: 0, y: 30 }
  }
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{
    duration: 0.8,
    delay: 0.1,
    ease: [0.22, 1, 0.36, 1],
  }}
  className="order-1 mx-auto w-full max-w-[440px] lg:order-2 lg:ml-auto"
>
  <div className="relative border border-[#354035] bg-[#151816] p-3">

    {/* Portrait frame */}
    <div className="relative aspect-square overflow-hidden bg-[#0B0D0C]">

      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#B8ED55]/[0.05]"
      />

      {/* Portrait */}
      <img
        src="/assets/osama.png"
        alt="Portrait of Muhammad Osama"
        width={600}
        height={600}
        loading="eager"
        className="relative z-10 h-full w-full object-cover object-center"
      />

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#151816]/60 to-transparent"
      />

      {/* Lime corner accents */}
      <span className="absolute left-0 top-0 z-30 h-8 w-8 border-l-2 border-t-2 border-[#B8ED55]" />

      <span className="absolute bottom-0 right-0 z-30 h-8 w-8 border-b-2 border-r-2 border-[#B8ED55]" />
    </div>

    {/* Portrait caption */}
    <div className="flex items-center justify-between gap-4 px-2 pt-4">
      <div>
        <p className="font-tech text-[11px] font-medium text-[#F2F3EE]">
          MUHAMMAD OSAMA
        </p>

        <p className="mt-1 font-tech text-[10px] uppercase tracking-[0.08em] text-[#9CA59E]">
          MERN STACK DEVELOPER
        </p>
      </div>

      <span className="h-2 w-2 bg-[#B8ED55]" />
    </div>
  </div>
</motion.div>

          {/* LEFT COLUMN: Professional introduction
              Mobile: Below portrait
              Desktop: Left side */}
          <motion.div
            variants={revealAnimation}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="order-2 min-w-0 lg:order-1"
          >
            {/* Main heading */}
            <h1
              id="about-heading"
              className="font-tech text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.12] tracking-[-0.06em]"
            >
              Beyond the
              <span className="text-[#B8ED55]"> code.</span>
            </h1>

            {/* Decorative accent */}
            <div className="mt-7 h-[2px] w-16 bg-[#B8ED55]" />

            {/* Introduction */}
            <div className="mt-8 max-w-[600px]">
              <p className="text-[17px] leading-8 text-[#F2F3EE] sm:text-[19px]">
                I'm{" "}
                <span className="font-semibold text-[#B8ED55]">
                  Muhammad Osama
                </span>
                , a full-stack web developer who enjoys
                building websites and applications that
                solve practical problems.
              </p>

              <p className="mt-5 text-[14px] leading-7 text-[#9CA59E] sm:text-[15px] sm:leading-8">
                I work with both frontend and backend
                development, from creating responsive
                interfaces to building REST APIs, handling
                authentication, and working with databases.
              </p>

              <p className="mt-5 text-[14px] leading-7 text-[#9CA59E] sm:text-[15px] sm:leading-8">
                I've developed personal full-stack projects
                and also built a live website for a local
                business. These experiences have helped me
                understand how to turn requirements into
                working features.
              </p>

              <p className="mt-5 text-[14px] leading-7 text-[#9CA59E] sm:text-[15px] sm:leading-8">
                I'm currently looking for opportunities
                to collaborate on real-world projects,
                contribute to development teams, and
                continue improving my technical skills.
              </p>
            </div>

            {/* Work page navigation */}
            <Link
              to="/work"
              className="group mt-8 inline-flex items-center gap-3 border-b border-[#B8ED55] pb-2 font-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[#B8ED55] transition-colors hover:text-[#D4FF82]"
            >
              EXPLORE MY WORK

              <FiArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

        {/* SECTION 3: Development highlights */}
        <div className="mt-20 sm:mt-24">

          {/* Highlights heading */}
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 bg-[#B8ED55]" />

            <h2 className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#B8ED55]">
              WHAT I BRING
            </h2>
          </div>

          {/* Highlight cards */}
          <div className="grid border-l border-t border-[#2D342F] md:grid-cols-3">
            {highlights.map((item, index) => (
              <motion.article
                key={item.number}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 18 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group flex min-h-[220px] flex-col border-b border-r border-[#2D342F] p-7 transition-colors duration-300 hover:bg-[#151816]"
              >
                <span className="font-tech text-[11px] text-[#B8ED55]">
                  / {item.number}
                </span>

                <h3 className="mt-10 font-tech text-[16px] font-medium text-[#F2F3EE]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[13px] leading-6 text-[#9CA59E]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* SECTION 4: Location and signature */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <span className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#7E8A80]">
            Karachi, Pakistan
          </span>

          <span className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#7E8A80]">
            Learning · Building · Improving
          </span>
        </div>
      </div>
    </section>
  );
}