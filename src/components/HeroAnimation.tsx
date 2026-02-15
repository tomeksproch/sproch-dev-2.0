import { motion } from "framer-motion";
import type { ImageMetadata } from "astro";

export const HeroAnimation = ({
  backgroundImage,
}: {
  backgroundImage: ImageMetadata;
}) => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-black text-white">
      <div className="absolute inset-0 z-0">
        <motion.img
          src={backgroundImage.src}
          alt="Background image of Tomek SPROCH"
          className="h-full w-full object-cover object-[75%_center] opacity-60 grayscale filter md:object-center"
          initial={{ scale: 1 }}
          animate={{ scale: 1.15 }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />
      </div>

      <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 pt-32 md:p-12 md:pt-40">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex items-start justify-between font-space-mono text-xs uppercase tracking-widest text-white/70 md:text-sm"
        >
          <div className="flex flex-col gap-1">
            <span>LAT: 50.0647° N</span>
            <span>LON: 19.9450° E</span>
            <span>
              STATUS: <span className="text-green-400">ONLINE</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <motion.span
                animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inline-flex h-full w-full rounded-full bg-green-400"
              />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            <span>AVAILABLE FOR HIRE</span>
          </div>
        </motion.div>

        <div className="relative mt-auto pb-6 md:pb-0">
          <div className="mb-6 w-full overflow-hidden md:mb-8">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 1.2,
                delay: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-px w-full origin-left bg-white/40 mix-blend-overlay max-w-[60%]"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
            className="mb-6 flex flex-col gap-1 font-space-mono text-[10px] uppercase leading-tight tracking-widest text-white/80 md:mb-10 md:text-xs"
          >
            <span>Frontend Engineer</span>
            <span>Crafting React Interfaces</span>
            <span>Located in Poland, PL</span>
          </motion.div>

          <div className="relative flex flex-col leading-[0.8]">
            <div className="relative z-20">
              <motion.h1
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 1,
                  delay: 1.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-anton text-[15vw] tracking-tighter text-white drop-shadow-xl"
              >
                SPROCH
              </motion.h1>
            </div>

            <div className="relative z-10 -mt-[0.4vw] ml-[12vw] md:-mt-[0.1vw] md:ml-[15vw]">
              <motion.h1
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 1,
                  delay: 1.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-anton text-[15vw] tracking-tighter text-white/60"
              >
                <span className="text-gray-500/80">.</span>DEV
              </motion.h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
