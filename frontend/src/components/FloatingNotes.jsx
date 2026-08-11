// components/FloatingNotes.jsx

import { motion } from "framer-motion";
import { FaMusic } from "react-icons/fa";

function FloatingNotes() {
  return (
    <>
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            opacity: 0,
            y: 200,
          }}
          animate={{
            opacity: [0.1, 0.6, 0.1],
            y: [-100, -600],
            x: [0, 100, -50],
          }}
          transition={{
            duration: 15 + i,
            repeat: Infinity,
            delay: i,
          }}
          className="absolute text-white/10"
          style={{
            left: `${10 + i * 8}%`,
            bottom: 0,
          }}
        >
          <FaMusic size={25} />
        </motion.div>
      ))}
    </>
  );
}

export default FloatingNotes;