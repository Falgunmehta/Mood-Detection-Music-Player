import { motion } from "framer-motion";

function AnalysisScreen() {

  const steps = [
    "Loading AI Model",
    "Extracting MFCC Features",
    "Analyzing Audio Patterns",
    "Detecting Mood",
    "Generating Result"
  ];

  return (
    <div
      className="
      mt-10
      rounded-3xl
      bg-white/5
      backdrop-blur-3xl
      border border-white/10
      p-10
      "
    >

      {/* AI Core */}

      <motion.div
        animate={{
          rotate: 360
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "linear"
        }}
        className="
        w-32
        h-32
        mx-auto
        rounded-full
        border-4
        border-cyan-400
        border-t-purple-500
        "
      />

      <h2
        className="
        text-center
        text-3xl
        font-bold
        mt-8
        "
      >
        AI Analyzing Music
      </h2>

      <p
        className="
        text-center
        text-gray-400
        mt-3
        "
      >
        Processing audio and detecting emotional patterns...
      </p>

      {/* Steps */}

      <div className="mt-10 space-y-5">

        {steps.map((step, index) => (

          <motion.div
            key={step}
            initial={{
              opacity: 0,
              x: -20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              delay: index * 0.5
            }}
            className="
            flex
            items-center
            gap-3
            text-gray-300
            "
          >
            <span className="text-green-400">
              ✓
            </span>

            {step}
          </motion.div>

        ))}

      </div>

      {/* Wave Animation */}

      <div
        className="
        flex
        justify-center
        gap-2
        mt-10
        "
      >

        {[...Array(20)].map((_, i) => (

          <motion.div
            key={i}
            animate={{
              height: [20, 80, 30, 70]
            }}
            transition={{
              repeat: Infinity,
              duration: 1,
              delay: i * 0.05
            }}
            className="
            w-2
            rounded-full
            bg-gradient-to-t
            from-cyan-400
            to-purple-500
            "
          />

        ))}

      </div>

    </div>
  );
}

export default AnalysisScreen;