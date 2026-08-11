import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCloudUploadAlt,
  FaMusic,
  FaCheckCircle,
} from "react-icons/fa";
import API from "../services/api";

function UploadZone({
  setLoading,
  setResult,
  setAudioFile
}) {
  const [selectedFile, setSelectedFile] = useState(null);

  const onDrop = useCallback(
    async (acceptedFiles) => {

      if (acceptedFiles.length === 0)
        return;

      const file = acceptedFiles[0];

      setSelectedFile(file);
      if (setAudioFile) setAudioFile(file);

      const formData = new FormData();

      formData.append(
        "file",
        file
      );

      try {

        setLoading(true);
        await new Promise(
          resolve =>
            setTimeout(resolve, 3000)
        );
        const response =
          await API.post(
            "/predict",
            formData,
            {
              headers: {
                "Content-Type":
                  "multipart/form-data",
              },
            }
          );

        setResult(
          response.data
        );

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    },
    [setLoading, setResult]
  );

  const {
    getRootProps,
    getInputProps,
    isDragActive,
  } = useDropzone({
    onDrop,
    accept: {
      "audio/mpeg": [".mp3"],
    },
    multiple: false,
  });

  return (
    <motion.div
      {...getRootProps()}
      whileHover={{
        scale: 1.01,
      }}
      whileTap={{
        scale: 0.99,
      }}
      className={`
        relative
        overflow-hidden
        rounded-[40px]
        border
        cursor-pointer
        backdrop-blur-3xl
        transition-all
        duration-300
        p-12
        md:p-16
        text-center

        ${isDragActive
          ? "border-purple-400 shadow-[0_0_100px_rgba(168,85,247,0.6)]"
          : "border-white/10"
        }

        bg-white/5
      `}
    >
      <input {...getInputProps()} />

      {/* Animated Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-purple-500/10 animate-pulse" />

      {/* Floating Circles */}
      <motion.div
        animate={{
          x: [0, 20, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute top-10 left-10 w-20 h-20 rounded-full bg-purple-500/10 blur-xl"
      />

      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute bottom-10 right-10 w-24 h-24 rounded-full bg-cyan-500/10 blur-xl"
      />

      {/* Upload Icon */}
      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="flex justify-center relative z-10"
      >
        <div className="relative">
          <div className="absolute inset-0 blur-2xl bg-purple-500 opacity-40 rounded-full" />

          <FaCloudUploadAlt
            size={90}
            className="text-purple-400 relative z-10"
          />
        </div>
      </motion.div>

      {/* Title */}
      <h2 className="text-4xl font-bold mt-8 relative z-10">
        Drop Your Track Here
      </h2>

      <p className="text-gray-400 mt-4 text-lg relative z-10">
        Upload an MP3 and let AI analyze its emotion
      </p>

      {/* Equalizer Animation */}
      <div className="flex justify-center gap-2 mt-10 relative z-10">
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              height: [20, 80, 30, 60, 25],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.08,
            }}
            className="w-2 rounded-full bg-gradient-to-t from-cyan-400 to-purple-500"
          />
        ))}
      </div>

      {/* Drag Text */}
      <AnimatePresence>
        {isDragActive && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="mt-8 relative z-10"
          >
            <p className="text-purple-300 text-xl font-semibold">
              Release to Upload 🎵
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* File Selected */}
      <AnimatePresence>
        {selectedFile && (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
            }}
            className="mt-10 relative z-10"
          >
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-green-500/10 border border-green-500/20">

              <FaCheckCircle className="text-green-400" />

              <FaMusic className="text-purple-400" />

              <span className="text-white font-medium">
                {selectedFile.name}
              </span>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Hint */}
      <div className="mt-8 text-gray-500 text-sm relative z-10">
        Supported Format: MP3
      </div>
    </motion.div>
  );
}

export default UploadZone;