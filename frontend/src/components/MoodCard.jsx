import { motion } from "framer-motion";
import ConfidenceMeter from "./ConfidenceMeter";

function MoodCard({ mood, confidence }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.7,
        y: 50,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      transition={{
        duration: 0.8,
      }}
      className="
        mt-10
        rounded-3xl
        bg-white/5
        backdrop-blur-3xl
        border
        border-white/10
        p-10
        overflow-hidden
        relative
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-cyan-500/5 to-purple-500/5" />

      <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <p className="text-gray-400 text-lg">
            Detected Mood
          </p>

          <h1 className="text-6xl md:text-7xl font-black mt-3 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            {mood}
          </h1>

          <p className="mt-4 text-gray-400">
            AI analyzed rhythm, energy, and audio features
            to determine the emotional state of this track.
          </p>

          {/* Stats */}
          <div className="mt-10 space-y-6">

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">
                  Energy
                </span>
                <span className="text-purple-400">
                  60%
                </span>
              </div>

              <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "60%" }}
                  transition={{ duration: 1.2 }}
                  className="h-full rounded-full bg-purple-500"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">
                  Positivity
                </span>
                <span className="text-cyan-400">
                  80%
                </span>
              </div>

              <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "80%" }}
                  transition={{ duration: 1.5 }}
                  className="h-full rounded-full bg-cyan-500"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">
                  Relaxation
                </span>
                <span className="text-green-400">
                  95%
                </span>
              </div>

              <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "95%" }}
                  transition={{ duration: 1.8 }}
                  className="h-full rounded-full bg-green-500"
                />
              </div>
            </div>

          </div>

          {/* Recommended Genres */}
          <div className="mt-10">
            <h3 className="text-xl font-semibold mb-4">
              Recommended Genres
            </h3>

            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300">
                Lo-Fi
              </span>

              <span className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
                Acoustic
              </span>

              <span className="px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-300">
                Ambient
              </span>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <ConfidenceMeter confidence={confidence} />
        </div>

      </div>
    </motion.div>
  );
}

export default MoodCard;