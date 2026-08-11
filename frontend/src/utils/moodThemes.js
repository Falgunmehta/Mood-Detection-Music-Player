import { motion } from "framer-motion";
import {
  FaPlay,
  FaPause,
  FaForward,
  FaBackward
} from "react-icons/fa";
import { useState } from "react";

function MusicPlayer({ mood }) {

  const [playing, setPlaying] =
    useState(false);

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="
      mt-10
      rounded-3xl
      bg-white/5
      backdrop-blur-3xl
      border border-white/10
      p-8
      "
    >

      <div className="flex items-center gap-6">

        <div
          className="
          w-24 h-24
          rounded-2xl
          bg-gradient-to-r
          from-purple-500
          to-cyan-500
          "
        />

        <div className="flex-1">

          <h2 className="text-2xl font-bold">
            Uploaded Track
          </h2>

          <p className="text-gray-400">
            Mood: {mood}
          </p>

          <div className="w-full h-2 bg-white/10 rounded-full mt-4">
            <div className="w-1/3 h-full bg-cyan-400 rounded-full" />
          </div>

        </div>

      </div>

      <div className="flex justify-center gap-8 mt-8">

        <button>
          <FaBackward size={24} />
        </button>

        <button
          onClick={() =>
            setPlaying(!playing)
          }
          className="
          w-16 h-16
          rounded-full
          bg-gradient-to-r
          from-purple-500
          to-cyan-500
          flex
          items-center
          justify-center
          "
        >
          {playing ?
            <FaPause />
            :
            <FaPlay />
          }
        </button>

        <button>
          <FaForward size={24} />
        </button>

      </div>

      <div className="flex justify-center gap-2 mt-8">

        {[...Array(20)].map((_, i) => (

          <motion.div
            key={i}
            animate={{
              height: [20, 70, 30]
            }}
            transition={{
              repeat: Infinity,
              duration: 1,
              delay: i * 0.05
            }}
            className="
            w-1
            rounded-full
            bg-cyan-400
            "
          />

        ))}

      </div>

    </motion.div>
  );
}

export default MusicPlayer;