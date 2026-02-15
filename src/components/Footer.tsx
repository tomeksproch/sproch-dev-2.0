import React from "react";
import { motion, type Variants } from "framer-motion";

const socialLinks = [
  { name: "GITHUB", href: "https://github.com/tomeksproch" },
  {
    name: "LINKEDIN",
    href: "https://www.linkedin.com/in/tomasz-sproch-10a6b11a1/",
  },
  { name: "TWITTER / X", href: "https://x.com/tomeksproch" },
];

const currentYear = new Date().getFullYear();

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { y: "100%", opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as any },
  },
};

export const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden bg-black px-4 py-12 text-white md:px-8 md:py-20"
    >
      <motion.div
        className="relative z-10 mx-auto max-w-screen-xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        variants={containerVariants}
      >
        <motion.div
          variants={itemVariants}
          className="mb-20 flex items-center gap-4"
        >
          <span className="font-space-mono text-xs uppercase tracking-widest opacity-50 text-white">
            03 / Initiate Contact
          </span>
          <div className="h-px w-12 bg-white/30"></div>
        </motion.div>

        <div className="flex flex-col leading-[0.85]">
          <div className="flex flex-wrap items-baseline gap-x-4 overflow-hidden md:gap-x-8">
            <motion.span
              variants={itemVariants}
              className="font-anton text-[16vw] uppercase md:text-[8rem] lg:text-[10rem]"
            >
              LET'S
            </motion.span>
            <motion.span
              variants={itemVariants}
              className="font-fancy text-[16vw] md:text-[8rem] lg:text-[10rem]"
            >
              Build
            </motion.span>
          </div>

          <div className="overflow-hidden">
            <motion.span
              variants={itemVariants}
              className="block font-anton text-[16vw] uppercase md:text-[8rem] lg:text-[10rem]"
            >
              SOMETHING
            </motion.span>
          </div>

          <div className="overflow-hidden">
            <motion.span
              variants={itemVariants}
              className="stroke-text block font-anton text-[16vw] uppercase md:text-[8rem] lg:text-[10rem]"
            >
              WICKED.
            </motion.span>
          </div>
        </div>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="my-12 h-px w-full origin-left bg-white/20 md:my-20"
        />

        <div className="flex flex-col justify-between gap-12 md:flex-row md:items-end">
          <motion.div variants={itemVariants} className="flex flex-col gap-6">
            <span className="font-space-mono text-xs uppercase tracking-widest text-white/40">
              Social Uplink
            </span>
            <ul className="flex flex-col gap-2">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-anton text-2xl uppercase tracking-wide text-white transition-colors duration-300 hover:text-white/50 md:text-3xl"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col items-start gap-4 text-right md:items-end"
          >
            <a
              href="mailto:tomek.sproch@gmail.com"
              className="font-anton text-3xl uppercase tracking-wide text-white transition-transform duration-300 hover:scale-105 md:text-6xl lg:text-7xl"
            >
              TOMEK.SPROCH@GMAIL.COM
            </a>

            <div className="mt-4 font-space-mono text-[10px] text-white/30 md:text-xs">
              © {currentYear} SPROCH.DEV — ALL RIGHTS RESERVED.
            </div>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
};
