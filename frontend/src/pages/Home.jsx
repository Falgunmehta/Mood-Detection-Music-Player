import { motion } from "framer-motion";
import UploadZone from "../components/UploadZone";
import BackgroundEffects from "../components/BackgroundEffects";
import { useState, useEffect } from "react";
import MoodCard from "../components/MoodCard";
import AnalysisScreen from "../components/AnalysisScreen";
import MusicPlayer from "../components/MusicPlayer";

function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [audioFile, setAudioFile] = useState(null);

  // Save to local storage when result comes in
  useEffect(() => {
    if (result && audioFile) {
      const history = JSON.parse(localStorage.getItem("moodHistory") || "[]");
      history.unshift({
        id: Date.now(),
        fileName: audioFile.name,
        mood: result.mood,
        confidence: result.confidence,
        date: new Date().toISOString()
      });
      localStorage.setItem("moodHistory", JSON.stringify(history));
    }
  }, [result, audioFile]);

  return (
    <div className="relative flex flex-col flex-1 w-full pt-24 pb-12 min-h-screen">
      <BackgroundEffects />

      <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-6 w-full">
        {!audioFile && !loading && !result && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <span className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300">
              AI Music Intelligence
            </span>

            <h1 className="mt-8 text-5xl md:text-7xl font-black leading-tight">
              Discover The
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Emotion
              </span>
              <br />
              Behind Every Song
            </h1>

            <p className="mt-6 text-xl text-gray-400 max-w-2xl mx-auto">
              Upload music and let Artificial Intelligence detect
              emotional patterns, sentiment, and mood instantly.
            </p>
          </motion.div>
        )}

        <div className="w-full max-w-4xl mt-12 flex flex-col items-center">
          {!audioFile && (
            <UploadZone 
              setLoading={setLoading}
              setResult={setResult}
              setAudioFile={setAudioFile}
            />
          )}

          {loading && (
            <div className="mt-10 w-full max-w-2xl">
              <AnalysisScreen />
            </div>
          )}

          {result && audioFile && !loading && (
            <div className="w-full space-y-8 mt-10">
              <MoodCard mood={result.mood} confidence={result.confidence} />
              <MusicPlayer mood={result.mood} file={audioFile} />
              
              <button 
                onClick={() => {
                  setResult(null);
                  setAudioFile(null);
                }}
                className="mx-auto block px-6 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
              >
                Analyze Another Track
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;