import { motion, type Variants } from "framer-motion";

interface AstroImage {
  src: string;
  width: number;
  height: number;
  format: string;
}

interface WorkItem {
  id: string;
  title: string;
  subtitle: string;
  stack: string;
  role: string;
  year: string;
  image: AstroImage;
  github: string;
  live: string;
}

export const Works = ({ works }: { works: WorkItem[] }) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any },
    },
  };

  return (
    <section
      id="work"
      className="relative w-full bg-paper px-6 py-24 md:px-12 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-10 right-[-1%] select-none overflow-hidden opacity-5 blur-md">
        <span className="font-anton text-[25vw] leading-none text-ink uppercase tracking-tighter block">
          Works
        </span>
      </div>

      <motion.div
        className="relative z-10 mx-auto max-w-screen-xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
      >
        <motion.div
          variants={itemVariants}
          className="mb-20 flex items-center gap-4"
        >
          <span className="font-space-mono text-xs uppercase tracking-widest opacity-50 text-ink">
            02 / Selected Works
          </span>
          <div className="h-px w-12 bg-ink/20"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="flex flex-col border-t border-ink/10"
        >
          {works.map((work) => (
            <motion.div
              key={work.id}
              variants={itemVariants}
              className="group relative flex flex-col border-b border-ink/10 py-12 md:flex-row md:items-center justify-between transition-colors duration-500 hover:bg-ink/[0.02]"
            >
              <div className="flex flex-col mb-8 md:mb-0">
                <span className="font-space-mono text-[10px] opacity-30 mb-2 uppercase tracking-tighter text-ink">
                  INDEX_{work.id}
                </span>
                <h3 className="flex flex-col leading-[0.8] text-ink">
                  <span className="font-anton text-6xl md:text-8xl lg:text-9xl uppercase">
                    {work.title}
                  </span>
                  <span className="font-fancy text-4xl md:text-6xl opacity-40 italic ml-4">
                    {work.subtitle}
                  </span>
                </h3>
              </div>

              <div className="hidden lg:flex flex-col gap-4 font-space-mono text-[10px] uppercase tracking-widest opacity-50 text-ink">
                <div className="flex flex-col">
                  <span className="opacity-40">Stack:</span>
                  <span>{work.stack}</span>
                </div>
                <div className="flex flex-col">
                  <span className="opacity-40">Role:</span>
                  <span>{work.role}</span>
                </div>
                <div className="flex flex-col">
                  <span className="opacity-40">Year:</span>
                  <span>{work.year}</span>
                </div>
              </div>

              <div className="relative flex flex-col items-end gap-6">
                <div className="relative h-48 w-full overflow-hidden bg-ink/5 shadow-2xl md:h-44 md:w-80">
                  <a
                    href={work.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full w-full cursor-pointer"
                  >
                    <motion.img
                      src={work.image.src}
                      alt={work.title}
                      className="h-full w-full object-cover grayscale transition-all duration-700 ease-in-out group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 transition-opacity duration-500 bg-ink/10 opacity-0 group-hover:opacity-100" />
                  </a>
                </div>

                <div className="flex gap-6 font-space-mono text-[10px] font-bold uppercase tracking-tighter text-ink">
                  {work.github && (
                    <a
                      href={work.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-opacity hover:opacity-50"
                    >
                      Github ↗
                    </a>
                  )}

                  <a
                    href={work.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-opacity hover:opacity-50"
                  >
                    Live Demo ↗
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};
