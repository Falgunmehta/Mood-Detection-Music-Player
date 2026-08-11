import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import BackgroundEffects from "../components/BackgroundEffects";
import { FaPlay, FaCalendarAlt } from "react-icons/fa";

function Dashboard() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("moodHistory") || "[]");
    setHistory(saved);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("moodHistory");
    setHistory([]);
  };

  return (
    <div className="relative flex flex-col flex-1 w-full pt-24 pb-12 min-h-screen">
      <BackgroundEffects />
      
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 flex-1">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-4xl font-bold">Analysis History</h1>
            <p className="text-gray-400 mt-2">Review your past track emotion analyses.</p>
          </div>
          {history.length > 0 && (
            <button 
              onClick={clearHistory}
              className="text-sm px-4 py-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors"
            >
              Clear History
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl">
            <p className="text-gray-400 text-lg">No history available yet. Upload a track to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {history.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-purple-500/30 transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center">
                    <FaPlay className="text-white/50" />
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-white/10 text-gray-300 flex items-center gap-1">
                    <FaCalendarAlt />
                    {new Date(item.date).toLocaleDateString()}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold truncate mb-1" title={item.fileName}>
                  {item.fileName}
                </h3>
                
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Detected Mood</span>
                  <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm font-medium">
                    {item.mood}
                  </span>
                </div>
                
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Confidence</span>
                  <span className="text-cyan-400 text-sm font-medium">
                    {item.confidence || "N/A"}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
