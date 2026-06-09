'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Award, CornerDownRight, Compass } from 'lucide-react';

interface Principle {
  name: string;
  kanji: string;
  translation: string;
  description: string;
  element: string;
  meta: string;
}

const principles: Principle[] = [
  {
    name: 'Kanso',
    kanji: '簡素',
    translation: 'Simplicity',
    description: 'The elimination of clutter and excess. Kanso reminds us that beauty does not require ornament; it is found in the clean, unburdened essence of things.',
    element: 'Wind / Void',
    meta: 'SEC-01 // SIMPLICITY'
  },
  {
    name: 'Fukinsei',
    kanji: '不均斉',
    translation: 'Asymmetry',
    description: 'The celebration of asymmetry and organic irregularity. In nature, perfection does not exist. Branches twist, rivers bend, and stones weather in balanced imperfection.',
    element: 'Stone / Earth',
    meta: 'SEC-02 // IRREGULARITY'
  },
  {
    name: 'Shibui',
    kanji: '渋味',
    translation: 'Subtle Elegance',
    description: 'A quiet, understated beauty. Shibui is beauty that does not demand attention, but rather reveals itself slowly over time through rich, quiet details.',
    element: 'Shadow / Oak',
    meta: 'SEC-03 // SUBTLETY'
  },
  {
    name: 'Shizen',
    kanji: '自然',
    translation: 'Naturalness',
    description: 'Artless authenticity. Shizen is the avoidance of forced structures or artificial pretension, allowing the true nature of things to flow without interference.',
    element: 'Water / River',
    meta: 'SEC-04 // AUTHENTICITY'
  },
  {
    name: 'Yugen',
    kanji: '幽玄',
    translation: 'Grace & Mystery',
    description: 'Profound grace and suggestion rather than outright statement. Yugen is the beauty of the half-hidden—mist in the valley, shadows on a screen, and silent depth.',
    element: 'Mist / Cloud',
    meta: 'SEC-05 // MYSTERY'
  },
  {
    name: 'Datsuzoku',
    kanji: '脱俗',
    translation: 'Transcending Rules',
    description: 'Freedom from conventional constraints. Datsuzoku is the spark of creativity that breaks out of habitual patterns, offering clean, unexpected perspectives.',
    element: 'Sprout / Bloom',
    meta: 'SEC-06 // TRANSCENDENCE'
  },
  {
    name: 'Seijaku',
    kanji: '静寂',
    translation: 'Quiet Stillness',
    description: 'Serene tranquility and silence. Seijaku is the state of quiet calm found in a moss garden or early morning mist, reflecting internal peace and solitude.',
    element: 'Moss / Solitude',
    meta: 'SEC-07 // STILLNESS'
  }
];

export default function PhilosophyShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = principles[activeIndex];

  return (
    <div className="w-full glass-panel rounded-[2rem] p-6 md:p-12 text-sand flex flex-col md:flex-row gap-8 md:gap-12 relative overflow-hidden">
      
      {/* Subtle Background Lines */}
      <div className="absolute right-0 bottom-0 opacity-[0.03] w-[300px] h-[300px] pointer-events-none">
        <Leaf className="w-full h-full text-sage" />
      </div>

      {/* Left Column: Interactive Navigation */}
      <div className="w-full md:w-1/3 flex flex-col gap-6 border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-8">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-sage flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-accent" />
            CORE ZEN LAWS
          </span>
          <h3 className="font-serif text-2xl font-light">The Seven Aesthetic Principles</h3>
        </div>

        <nav className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-2 pb-2 md:pb-0 scrollbar-none">
          {principles.map((item, idx) => (
            <button
              key={item.name}
              onClick={() => setActiveIndex(idx)}
              className={`flex items-center justify-between text-left py-2.5 px-4 rounded-xl font-mono text-xs uppercase tracking-widest cursor-pointer transition-all duration-300 whitespace-nowrap md:whitespace-normal interactive ${
                activeIndex === idx 
                  ? 'bg-white/10 text-white border-l-[3px] border-accent pl-5' 
                  : 'text-sage hover:text-sand hover:bg-white/5 border-l-[3px] border-transparent'
              }`}
              data-cursor-expand
              data-cursor-text={item.name}
            >
              <span>{item.name}</span>
              <span className="opacity-40 text-[9px] hidden md:inline">0{idx + 1}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Right Column: Dynamic Presentation */}
      <div className="w-full md:w-2/3 flex flex-col justify-between min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.name}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            {/* Header: Name and Kanji */}
            <div className="flex items-end justify-between border-b border-white/5 pb-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-sage">{active.meta}</span>
                <h4 className="font-serif text-3xl md:text-4xl font-normal tracking-tight text-white flex items-baseline gap-3">
                  {active.name}
                  <span className="font-sans text-xs md:text-sm font-light text-sage tracking-wider">
                    ({active.translation})
                  </span>
                </h4>
              </div>
              
              {/* Massive elegant Kanji symbol overlaying */}
              <div className="font-serif text-5xl md:text-6xl text-sage/20 italic font-light leading-none select-none">
                {active.kanji}
              </div>
            </div>

            {/* Description */}
            <p className="font-sans text-sm sm:text-base font-light leading-relaxed text-sage max-w-xl">
              {active.description}
            </p>

            {/* Footer Telemetry */}
            <div className="grid grid-cols-2 gap-4 mt-4 font-mono text-[10px] tracking-widest text-sage/80 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
              <div className="flex items-center gap-1.5">
                <CornerDownRight className="w-3 h-3 text-accent" />
                <span>MAPPED ELEMENT: <strong className="text-sand">{active.element}</strong></span>
              </div>
              <div className="flex items-center gap-1.5 justify-end">
                <Award className="w-3 h-3 text-accent animate-pulse" />
                <span>LAW 0{activeIndex + 1} / 07</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}
