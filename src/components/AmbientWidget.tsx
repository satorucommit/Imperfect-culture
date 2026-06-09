'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Sliders, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * AmbientWidget displays atmospheric control sliders and ambient music toggles
 * in the bottom-left corner of the screen.
 */
export default function AmbientWidget() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.2);
  const [grainOpacity, setGrainOpacity] = useState(0.045);
  const [showSliders, setShowSliders] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize HTML5 Audio with relaxing piano music
    audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = volume;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Update volume reactively
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Update grain opacity CSS variable on document element
  useEffect(() => {
    document.documentElement.style.setProperty('--grain-opacity', grainOpacity.toString());
  }, [grainOpacity]);

  const handlePlayToggle = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch((err) => console.log("Audio playback failed:", err));
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-[999] flex flex-col items-start gap-3 pointer-events-auto">
      {/* Slider Control Panel */}
      <AnimatePresence>
        {showSliders && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel p-4 rounded-2xl flex flex-col gap-4 text-sand w-[220px] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-mono text-[9px] uppercase tracking-widest text-sage">Atmosphere Panel</span>
              <Sliders className="w-3 h-3 text-sage" />
            </div>

            {/* Volume Control */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-wider text-sage">
                <span>Sound Level</span>
                <span>{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full accent-sage bg-white/10 h-[3px] rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Grain Control */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-wider text-sage">
                <span>Paper Grain</span>
                <span>{(grainOpacity * 100).toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="0.01"
                max="0.10"
                step="0.005"
                value={grainOpacity}
                onChange={(e) => setGrainOpacity(parseFloat(e.target.value))}
                className="w-full accent-sage bg-white/10 h-[3px] rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Trigger Buttons */}
      <div className="flex items-center gap-2">
        <motion.button
          onClick={handlePlayToggle}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="glass-panel w-10 h-10 rounded-full flex items-center justify-center text-sand hover:text-white transition-colors cursor-pointer interactive"
          data-cursor-text={isPlaying ? "Mute" : "Play"}
        >
          {isPlaying ? (
            <div className="flex items-end gap-[3px] h-3.5 items-center justify-center">
              {/* Animating Waveform Bars */}
              <div className="w-[2px] h-3 bg-sand rounded-sm animate-audio-bar-1" />
              <div className="w-[2px] h-4 bg-sand rounded-sm animate-audio-bar-2" style={{ animationDelay: '0.15s' }} />
              <div className="w-[2px] h-2 bg-sand rounded-sm animate-audio-bar-3" style={{ animationDelay: '0.3s' }} />
              <div className="w-[2px] h-3 bg-sand rounded-sm animate-audio-bar-2" style={{ animationDelay: '0.05s' }} />
            </div>
          ) : (
            <Music className="w-3.5 h-3.5 text-sage" />
          )}
        </motion.button>

        <motion.button
          onClick={() => setShowSliders(!showSliders)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`glass-panel w-10 h-10 rounded-full flex items-center justify-center text-sand hover:text-white transition-colors cursor-pointer interactive ${showSliders ? 'border-sage bg-white/10' : ''}`}
          data-cursor-text="Mood"
        >
          <Sliders className="w-3.5 h-3.5 text-sage" />
        </motion.button>
      </div>
    </div>
  );
}
