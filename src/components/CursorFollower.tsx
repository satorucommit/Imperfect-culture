'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * CursorFollower provides a hardware-accelerated, spring-smoothed cursor.
 * It detects desktop fine-pointers, hides the default cursor, and morphs
 * into an organic fluid blob when hovering over interactive targets.
 */
export default function CursorFollower() {
  const [hovered, setHovered] = useState(false);
  const [hoverText, setHoverText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  // Position motion values initialized off-screen
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Smooth springs for outer cursor lag
  const springConfig = { damping: 40, stiffness: 350, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only mount for device capabilities with fine pointer (mouse/trackpad)
    if (!window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    
    setIsFinePointer(true);
    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Expand cursor on typical links, buttons, or custom interactive markers
      const interactive = target.closest('a, button, [data-cursor-expand], .interactive');
      
      if (interactive) {
        setHovered(true);
        const text = interactive.getAttribute('data-cursor-text') || '';
        setHoverText(text);
      } else {
        setHovered(false);
        setHoverText('');
      }
    };

    const handleMouseLeaveWindow = () => setIsVisible(false);
    const handleMouseEnterWindow = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isFinePointer || !isVisible) return null;

  return (
    <>
      {/* Outer organic ring wrapper */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-sage pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center text-[9px] uppercase tracking-widest text-sand overflow-hidden font-medium"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovered ? 84 : 32,
          height: hovered ? 84 : 32,
          backgroundColor: hovered ? 'rgba(122, 139, 123, 0.35)' : 'rgba(255, 255, 255, 0)',
          borderColor: hovered ? 'rgba(223, 213, 198, 0.85)' : '#7A8B7B',
          // Wabi-Sabi organic fluid blob shape: asymmetrical border radius
          borderRadius: hovered 
            ? '38% 62% 63% 37% / 41% 44% 56% 59%' 
            : '50%',
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 180,
          mass: 0.45,
        }}
      >
        {hovered && hoverText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center font-sans tracking-[0.15em] px-2 select-none"
          >
            {hoverText}
          </motion.span>
        )}
      </motion.div>

      {/* Inner precise dot tracking exact mouse coordinate */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-sand rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hovered ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
