import React from "react";
import { motion, type Variants } from "framer-motion";

const arsenal = [
  "React",
  "Next.js 15",
  "TypeScript",
  "Astro",
  "Tailwind V4",
  "Framer Motion",
  "Zustand",
  "Better-Auth",
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as any,
    },
  },
};

export const Manifesto = () => {
  return (
    <section
      id="about"
      className="relative w-full bg-paper px-6 py-24 text-ink md:px-12 md:py-32 overflow-hidden"
    >
      <motion.div
        className="mx-auto max-w-screen-xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        variants={containerVariants}
      >
        <motion.div
          variants={itemVariants}
          className="mb-12 flex items-center gap-4"
        >
          <span className="font-space-mono text-xs uppercase tracking-widest opacity-50">
            01 / The Manifesto
          </span>
          <div className="h-px w-12 bg-ink/20"></div>
        </motion.div>

        <div className="mb-20">
          <h2 className="flex flex-col font-anton text-[12vw] uppercase leading-[0.9] md:text-[8vw] lg:text-[7vw]">
            <div className="overflow-hidden">
              <motion.span variants={itemVariants} className="block">
                I build digital
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span variants={itemVariants} className="block">
                experiences that
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span
                variants={itemVariants}
                className="flex flex-wrap items-baseline gap-x-4"
              >
                <span className="font-fancy lowercase italic tracking-normal">
                  bleed
                </span>
                <span>quality.</span>
              </motion.span>
            </div>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-16 border-t border-ink/10 pt-12 lg:grid-cols-12">
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-8 lg:col-span-7"
          >
            <p className="font-space-mono text-lg leading-relaxed md:text-xl">
              Over the last 3 years, I've dedicated my craft to mastering the
              React ecosystem. I don't just write code; I architect resilient
              frontend solutions that stand the test of time and traffic.
            </p>
            <p className="font-space-mono text-sm leading-relaxed opacity-70 md:text-base max-w-2xl">
              My approach combines rigorous engineering principles with an
              experimental design ethos, resulting in web applications that feel
              substantial and purposeful.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="lg:col-span-5">
            <div className="rounded-sm border border-ink/5 bg-ink/[0.02] p-8 transition-colors hover:bg-ink/[0.04]">
              <div className="mb-8 flex items-center justify-between">
                <h3 className="font-anton text-2xl uppercase">Arsenal</h3>
                <motion.svg
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="h-5 w-5 opacity-40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  ></path>
                  <circle cx="12" cy="12" r="3" strokeWidth="1.5"></circle>
                </motion.svg>
              </div>
              <div className="flex flex-wrap gap-3">
                {arsenal.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 + 1.2 }}
                    className="border border-ink/10 bg-white px-3 py-1 font-space-mono text-xs uppercase tracking-wider shadow-sm transition-all hover:-translate-y-1 hover:shadow-md hover:border-ink/30 cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
