'use client';

import { useScroll, useVelocity, useSpring } from 'framer-motion';

/**
 * Custom hook to calculate smoothed scroll velocity.
 * Returns a motion value representing the user's current scroll speed.
 */
export function useScrollVelocity() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  
  // Smooth the raw velocity using spring physics to avoid jittery animations
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 55,
    stiffness: 200,
    mass: 0.6,
  });
  
  return smoothVelocity;
}
export default useScrollVelocity;
