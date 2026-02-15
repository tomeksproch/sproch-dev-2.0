import { motion } from "framer-motion";

const items = [
  "FRONTEND ENGINEER",
  "REACT DEVELOPER",
  "TYPESCRIPT DRIVEN",
  "NEXT.JS SOLUTIONS",
  "PIXEL PERFECT UI",
  "PERFORMANCE FOCUSED",
  "ASTRO ENTHUSIAST",
  "MODERN WEB DESIGN",
];

export const Marquee = () => {
  return (
    <div className="relative z-20 w-full overflow-hidden border-y border-white/10 bg-black py-4 md:py-6">
      <div className="flex whitespace-nowrap">
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
          }}
          className="flex min-w-full gap-8 md:gap-16 pr-8 md:pr-16"
        >
          {[...items, ...items, ...items, ...items].map((item, i) => (
            <div key={i} className="flex items-center gap-8 md:gap-16">
              <span className="font-space-mono text-sm font-bold tracking-widest text-white/90 md:text-base">
                {item}
              </span>
              <span className="text-white/30">—</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
