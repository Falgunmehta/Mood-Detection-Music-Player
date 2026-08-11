import { motion } from "framer-motion";
import { FaPlay, FaPause, FaForward, FaBackward, FaMusic } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";

function MusicPlayer({ mood, file }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [audioUrl, setAudioUrl] = useState(null);
  
  const audioRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);
  const requestRef = useRef(null);
  
  const [visualizerData, setVisualizerData] = useState(new Array(20).fill(10));

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setAudioUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [file]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
      setupAudioContext();
    }
    setPlaying(!playing);
  };

  const setupAudioContext = () => {
    if (!audioRef.current || analyserRef.current) return;
    
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioContext();
    const analyser = audioCtx.createAnalyser();
    
    const source = audioCtx.createMediaElementSource(audioRef.current);
    source.connect(analyser);
    analyser.connect(audioCtx.destination);
    
    analyser.fftSize = 64;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    
    analyserRef.current = analyser;
    dataArrayRef.current = dataArray;
    
    updateVisualizer();
  };

  const updateVisualizer = () => {
    if (!analyserRef.current || !dataArrayRef.current) return;
    
    analyserRef.current.getByteFrequencyData(dataArrayRef.current);
    
    const bars = [];
    const step = Math.floor(dataArrayRef.current.length / 20) || 1;
    for (let i = 0; i < 20; i++) {
      const value = dataArrayRef.current[i * step] || 0;
      bars.push(Math.max(10, (value / 255) * 80));
    }
    setVisualizerData(bars);
    
    requestRef.current = requestAnimationFrame(updateVisualizer);
  };

  useEffect(() => {
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100 || 0);
    }
  };

  const handleEnded = () => {
    setPlaying(false);
    setProgress(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-10 rounded-3xl bg-white/5 backdrop-blur-3xl border border-white/10 p-8"
    >
      {audioUrl && (
        <audio 
          ref={audioRef} 
          src={audioUrl} 
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
        />
      )}

      <div className="flex items-center gap-6">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center">
          <FaMusic size={32} className="text-white/50" />
        </div>

        <div className="flex-1">
          <h2 className="text-2xl font-bold truncate max-w-sm" title={file?.name}>{file?.name || "Uploaded Track"}</h2>
          <p className="text-gray-400 mt-1">Mood: <span className="text-purple-400 font-semibold">{mood}</span></p>

          <div 
            className="w-full h-2 bg-white/10 rounded-full mt-4 overflow-hidden relative cursor-pointer group"
            onClick={(e) => {
              if (audioRef.current && audioRef.current.duration) {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const newProgress = (clickX / rect.width);
                audioRef.current.currentTime = newProgress * audioRef.current.duration;
              }
            }}
          >
            <div 
              className="h-full bg-cyan-400 rounded-full transition-all duration-100 group-hover:bg-cyan-300" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-8 mt-8">
        <button className="text-gray-400 hover:text-white transition">
          <FaBackward size={24} />
        </button>

        <button
          onClick={togglePlay}
          className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        >
          {playing ? <FaPause size={20} /> : <FaPlay size={20} className="ml-1" />}
        </button>

        <button className="text-gray-400 hover:text-white transition">
          <FaForward size={24} />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-8 items-end h-[80px]">
        {visualizerData.map((height, i) => (
          <motion.div
            key={i}
            animate={{ height: playing ? height : 10 }}
            transition={{ type: "tween", duration: 0.05 }}
            className="w-1.5 rounded-full bg-gradient-to-t from-cyan-400 to-purple-500"
            style={{ height: "10px" }}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default MusicPlayer;