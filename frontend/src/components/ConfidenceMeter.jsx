import { motion } from "framer-motion";

function ConfidenceMeter({ confidence }) {

  const circumference = 2 * Math.PI * 70;

  const offset =
    circumference -
    (confidence / 100) * circumference;

  return (
    <div className="flex justify-center">

      <svg width="180" height="180">

        <circle
          cx="90"
          cy="90"
          r="70"
          stroke="#1e293b"
          strokeWidth="12"
          fill="none"
        />

        <motion.circle
          cx="90"
          cy="90"
          r="70"
          stroke="#8b5cf6"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{
            strokeDashoffset: circumference
          }}
          animate={{
            strokeDashoffset: offset
          }}
          transition={{
            duration: 2
          }}
          transform="rotate(-90 90 90)"
        />

        <text
          x="90"
          y="100"
          textAnchor="middle"
          fill="white"
          fontSize="28"
        >
          {confidence}%
        </text>

      </svg>

    </div>
  );
}

export default ConfidenceMeter;