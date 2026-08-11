import { motion } from "framer-motion";

function BackgroundEffects() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 150, 0],
          y: [0, 80, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
        }}
        className="absolute top-0 left-0 w-[600px] h-[600px] bg-purple-600 rounded-full blur-[150px] opacity-20"
      />

      <motion.div
        animate={{
          x: [0, -150, 0],
          y: [0, -80, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-500 rounded-full blur-[150px] opacity-20"
      />

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-1/2 top-1/2 w-[800px] h-[800px] border border-white/5 rounded-full"
      />
    </>
  );
}

export default BackgroundEffects;