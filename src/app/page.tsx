'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollVelocity } from '@/hooks/useScrollVelocity';
import PhilosophyShowcase from '@/components/PhilosophyShowcase';
import { ArrowDown, CornerDownRight, Leaf, Sparkles, Compass, Eye, RefreshCw, Layers } from 'lucide-react';

// ==========================================
// 1. DYNAMIC SVG MORPHING BACKGROUND BLOB
// ==========================================
const pathA = "M 50,15 C 75,10 90,25 90,50 C 90,75 75,90 50,90 C 25,90 10,75 10,50 C 10,25 25,20 50,15 Z";
const pathB = "M 50,10 C 82,6 95,30 85,55 C 75,80 82,92 48,85 C 16,78 12,56 20,40 C 28,24 18,14 50,10 Z";
const pathC = "M 48,8 C 70,16 86,10 92,44 C 98,78 68,76 54,90 C 40,104 16,82 8,50 C 0,18 26,0 48,8 Z";
const pathD = "M 50,20 C 72,16 80,24 88,48 C 96,72 72,82 50,78 C 28,74 14,76 12,50 C 10,24 28,24 50,20 Z";

function MorphingBlob() {
  const { scrollYProgress } = useScroll();
  
  // Morph scale and positioning linked to scroll
  const blobScale = useTransform(scrollYProgress, [0, 0.45], [1, 2.3]);
  const blobY = useTransform(scrollYProgress, [0, 0.45], [0, 350]);
  const blobRotate = useTransform(scrollYProgress, [0, 1], [0, 140]);
  
  const smoothScale = useSpring(blobScale, { damping: 45, stiffness: 100 });
  const smoothY = useSpring(blobY, { damping: 45, stiffness: 100 });
  const smoothRotate = useSpring(blobRotate, { damping: 45, stiffness: 100 });

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-0">
      <motion.div
        style={{
          scale: smoothScale,
          y: smoothY,
          rotate: smoothRotate,
        }}
        className="w-[35vw] h-[35vw] min-w-[290px] min-h-[290px] opacity-[0.22] filter blur-[70px] transition-colors duration-1000"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-sage">
          <motion.path
            animate={{
              d: [pathA, pathB, pathC, pathD, pathA],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>
      </motion.div>
    </div>
  );
}

// ==========================================
// 2. CHARACTER SPLIT TEXT REVEAL COMPONENT
// ==========================================
interface SplitTextProps {
  text: string;
  delay?: number;
}

function SplitText({ text, delay = 0 }: SplitTextProps) {
  const words = text.split(" ");
  return (
    <span className="inline-block">
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.3em] overflow-hidden py-1">
          {word.split("").map((char, cIdx) => (
            <motion.span
              key={cIdx}
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 1.3,
                ease: [0.16, 1, 0.3, 1], // Expo-like out
                delay: delay + (wIdx * 0.1) + (cIdx * 0.025),
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  );
}

// ==========================================
// 3. ELASTIC & INTERACTIVE BENTO CARD
// ==========================================
interface BentoCardProps {
  className?: string;
  title: string;
  subtitle: string;
  description: string;
  imgSrc: string;
  imgAlt: string;
  index: number;
}

function BentoCard({ className = '', title, subtitle, description, imgSrc, imgAlt, index }: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Velocity border deformation
  const scrollVelocity = useScrollVelocity();
  const absVelocity = useTransform(scrollVelocity, (v) => Math.abs(Number(v)));
  
  // Define border deformation based on velocity. Snap back to 32px (rounded-3xl) at rest.
  const tl = useTransform(absVelocity, [0, 2500], [32, 96]);
  const tr = useTransform(absVelocity, [0, 2500], [32, 12]);
  const br = useTransform(absVelocity, [0, 2500], [32, 88]);
  const bl = useTransform(absVelocity, [0, 2500], [32, 20]);
  
  const tl2 = useTransform(absVelocity, [0, 2500], [32, 16]);
  const tr2 = useTransform(absVelocity, [0, 2500], [32, 90]);
  const br2 = useTransform(absVelocity, [0, 2500], [32, 10]);
  const bl2 = useTransform(absVelocity, [0, 2500], [32, 80]);
  
  const borderRadius = useMotionTemplate`${tl}px ${tr}px ${br}px ${bl}px / ${tl2}px ${tr2}px ${br2}px ${bl2}px`;
  
  // 3D Parallax Mouse Tilt
  const rotateX = useSpring(0, { damping: 25, stiffness: 200 });
  const rotateY = useSpring(0, { damping: 25, stiffness: 200 });
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const xRatio = (e.clientX - rect.left) / width - 0.5;
    const yRatio = (e.clientY - rect.top) / height - 0.5;
    
    rotateX.set(-yRatio * 10); // Max tilt 10 degrees
    rotateY.set(xRatio * 10);
  };
  
  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };
  
  // Viewport-based scroll image parallax mapping
  const { scrollYProgress: cardScroll } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });
  
  const imgScale = useTransform(cardScroll, [0, 1], [1.18, 1.0]);
  const imgY = useTransform(cardScroll, [0, 1], [-25, 25]);
  const smoothImgScale = useSpring(imgScale, { damping: 30, stiffness: 120 });
  const smoothImgY = useSpring(imgY, { damping: 30, stiffness: 120 });

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-panel overflow-hidden relative group flex flex-col justify-end p-8 ${className}`}
      style={{
        borderRadius,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
      data-cursor-expand
      data-cursor-text="Explore"
    >
      {/* Background Media with custom parallax and overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent z-10 transition-all duration-1000 group-hover:from-black/95 group-hover:via-black/55" />
        <motion.div
          style={{
            scale: smoothImgScale,
            y: smoothImgY,
          }}
          className="w-full h-[120%] relative -top-[10%]"
        >
          <Image
            src={imgSrc}
            alt={imgAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={index === 0}
            className="object-cover transition-all duration-[1200ms] filter grayscale contrast-[1.12] brightness-[0.85] group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-105"
          />
        </motion.div>
      </div>

      {/* Narrative Telemetry */}
      <div className="relative z-20 flex flex-col gap-2 transform translate-z-[40px] text-sand transition-transform duration-500">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-sage group-hover:text-sand-light transition-colors duration-500">
          {subtitle}
        </span>
        <h3 className="font-serif text-2xl md:text-3xl font-normal leading-tight mb-2">
          {title}
        </h3>
        <p className="font-sans text-xs md:text-sm font-light leading-relaxed max-w-sm opacity-70 group-hover:opacity-100 transition-opacity duration-500">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

// ==========================================
// 4. MAIN PAGE STORYTELLER
// ==========================================
export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const narrativeRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  
  // Custom magnetic scroll to top
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    // Initialize GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Timeline color shift interpolation (Moss Green -> Earthy Sand)
    const colorShiftTrigger = ScrollTrigger.create({
      trigger: '#narrative-section',
      start: 'top 65%',
      end: 'bottom 20%',
      onEnter: () => {
        document.body.classList.add('theme-sand');
      },
      onLeaveBack: () => {
        document.body.classList.remove('theme-sand');
      },
      onEnterBack: () => {
        document.body.classList.add('theme-sand');
      },
      onLeave: () => {
        // Stay sand
      }
    });

    // GSAP Horizontal Scroll pinning animation
    const slider = sliderRef.current;
    const horizSection = horizontalSectionRef.current;
    let pinTween: gsap.core.Tween | null = null;
    
    if (slider && horizSection) {
      const scrollWidth = slider.scrollWidth;
      const windowWidth = window.innerWidth;
      // Animate translation of the inner div based on sticky scrolling container depth
      pinTween = gsap.to(slider, {
        x: -(scrollWidth - windowWidth + 120),
        ease: 'none',
        scrollTrigger: {
          trigger: horizSection,
          pin: true,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          scrub: 1.2,
          invalidateOnRefresh: true,
        }
      });
    }

    // GSAP character tracking and blur reveal
    const revealTimeline = gsap.context(() => {
      gsap.fromTo(
        '.narrative-text',
        { filter: 'blur(16px)', letterSpacing: '-0.06em', opacity: 0, y: 35 },
        {
          filter: 'blur(0px)',
          letterSpacing: '0.05em',
          opacity: 1,
          y: 0,
          duration: 1.8,
          stagger: 0.28,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '#narrative-section',
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Fine botanical branch subtle scroll parallax tilt
      gsap.to('.botanical-parallax', {
        y: -120,
        rotate: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '#narrative-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        }
      });
    }, containerRef);

    return () => {
      colorShiftTrigger.kill();
      if (pinTween) {
        pinTween.scrollTrigger?.kill();
        pinTween.kill();
      }
      revealTimeline.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden">
      
      {/* ---------------- SECTION 1: HERO ("THE GENESIS") ---------------- */}
      <section className="relative min-h-screen w-full flex flex-col justify-between px-6 py-12 md:px-16 md:py-16 z-10">
        
        {/* Background Morphing Shape */}
        <MorphingBlob />

        {/* Hero Header */}
        <header className="w-full flex items-center justify-between z-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-sage hover:text-sand transition-colors cursor-pointer"
          >
            <Leaf className="w-3.5 h-3.5" />
            <span>WABI-SABI NATURE</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-mono text-[9px] uppercase tracking-[0.25em] text-sage hidden sm:flex items-center gap-4"
          >
            <span>[ CHAPTER 01 / GENESIS ]</span>
            <span>50.12N / 122.42W</span>
          </motion.div>
        </header>

        {/* Main Title Center */}
        <div className="w-full flex flex-col items-center justify-center my-auto text-center z-20 relative max-w-6xl mx-auto font-light">
          <h1 className="font-serif text-5xl sm:text-7xl md:text-9xl tracking-tight leading-none text-sand mb-8">
            <SplitText text="IMPERFECT" delay={0.2} /><br />
            <span className="font-serif italic font-light pl-4 md:pl-20 text-sage">
              <SplitText text="BEAUTY" delay={0.6} />
            </span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
            className="font-sans text-xs sm:text-sm font-light max-w-lg leading-relaxed text-sage/90 px-4"
          >
            Embracing organic asymmetry, transient elements, and weathered textures. In the quiet decay of nature lies the ultimate architectural masterpiece.
          </motion.p>
        </div>

        {/* Hero Footer Scroll Telemetry */}
        <footer className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0 z-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.4 }}
            className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-wider text-sage"
          >
            <Compass className="w-3.5 h-3.5 animate-spin-slow text-accent" />
            <span>Scroll downward to trace the flow</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.5 }}
            className="flex gap-8 font-mono text-[9px] uppercase tracking-widest text-sage"
          >
            <a href="#bento-section" className="hover:text-sand transition-colors flex items-center gap-1.5 interactive" data-cursor-text="Down">
              <span>EXPLORE SHOWCASE</span>
              <ArrowDown className="w-3 h-3 animate-bounce" />
            </a>
          </motion.div>
        </footer>
      </section>

      {/* ---------------- SECTION 2: FEATURE BENTO GRID ---------------- */}
      <section 
        id="bento-section" 
        className="relative py-24 md:py-36 px-6 md:px-16 z-20 max-w-6xl mx-auto w-full"
      >
        <div className="flex flex-col gap-4 mb-16 md:mb-24">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-sage flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            THE BENTO GRID ECOSYSTEM
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-sand leading-tight">
            Fluid dynamics of organic forms.
          </h2>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full mb-24">
          
          {/* Card 1: col-span-2 */}
          <BentoCard
            title="Honoring Asymmetry"
            subtitle="01 / FUGENSO"
            description="Celebrating the beauty of unbalanced weight, organic geometries, and irregular structures sculpted over lifetimes by raw elements."
            imgSrc="/images/rock_asymmetry.png"
            imgAlt="Asymmetrical stone covered in green moss"
            index={0}
            className="col-span-1 md:col-span-2 h-[400px] md:h-[480px]"
          />

          {/* Card 2: col-span-1 */}
          <BentoCard
            title="Tactile Materiality"
            subtitle="02 / KANSO"
            description="Emphasizing natural weathering, raw texture, and cracks. Truth of material over superficial polish."
            imgSrc="/images/wood_texture.png"
            imgAlt="Driftwood texture with moss lichen"
            index={1}
            className="col-span-1 h-[400px] md:h-[480px]"
          />

          {/* Card 3: col-span-1 */}
          <BentoCard
            title="Organic Reclaimer"
            subtitle="03 / SHINBOKU"
            description="Lush moss layers slowly colonizing rock crevices, showing how growth finds its roots in the scars of decay."
            imgSrc="/images/moss_growth.png"
            imgAlt="Moss growing on slate rock cracks"
            index={2}
            className="col-span-1 h-[400px] md:h-[460px]"
          />

          {/* Card 4: col-span-2 */}
          <BentoCard
            title="The Art of Decay"
            subtitle="04 / MUJO"
            description="Warm ochres of autumn leaves dissolving into charcoal soil. A peaceful meditation on the continuous flow of change."
            imgSrc="/images/autumn_leaves.png"
            imgAlt="Decaying leaf with raindrops"
            index={3}
            className="col-span-1 md:col-span-2 h-[400px] md:h-[460px]"
          />

        </div>

        {/* ---------------- SUB-SECTION 2B: PHILOSOPHY SHOWCASE ---------------- */}
        <div className="w-full mt-12">
          <PhilosophyShowcase />
        </div>
      </section>

      {/* ---------------- SECTION 3: GSAP PINNED HORIZONTAL STORY ---------------- */}
      <section 
        ref={horizontalSectionRef} 
        id="horizontal-sec"
        className="relative h-[250vh] bg-transparent z-20 w-full"
      >
        <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
          
          {/* Timeline background indicator */}
          <div className="absolute top-10 left-12 md:left-24 font-mono text-[9px] uppercase tracking-[0.3em] text-sage/60 z-30 flex items-center gap-2">
            <Layers className="w-3.5 h-3.5" />
            <span>EXHIBITION // THE WEATHERING OF TIME</span>
          </div>

          <div 
            ref={sliderRef} 
            className="flex gap-16 px-12 md:px-24 flex-nowrap"
            style={{ width: 'max-content' }}
          >
            
            {/* Panel 1: Kintsugi */}
            <div className="w-[85vw] md:w-[70vw] shrink-0 h-[60vh] md:h-[65vh] flex flex-col md:flex-row items-center gap-8 md:gap-12 relative glass-panel rounded-[2rem] p-6 md:p-12 overflow-hidden shadow-2xl">
              <div className="w-full md:w-1/2 h-1/2 md:h-full relative rounded-xl overflow-hidden pointer-events-none">
                <Image
                  src="/images/kintsugi_bowl.png"
                  alt="Kintsugi repaired tea bowl"
                  fill
                  className="object-cover filter grayscale contrast-125 brightness-[0.8]"
                />
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center text-sand gap-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-sage">01 // REPAIR AND SOUL</span>
                <h4 className="font-serif text-3xl font-light">Kintsugi (金継ぎ)</h4>
                <p className="font-sans text-xs md:text-sm font-light leading-relaxed text-sage/90 max-w-sm">
                  When a vessel breaks, we do not throw it away. We join the fractured edges with gold lacquer. The damage is illuminated, not hidden, showing that wounds are details of beauty and resilience.
                </p>
              </div>
            </div>

            {/* Panel 2: Temple Wood */}
            <div className="w-[85vw] md:w-[70vw] shrink-0 h-[60vh] md:h-[65vh] flex flex-col md:flex-row items-center gap-8 md:gap-12 relative glass-panel rounded-[2rem] p-6 md:p-12 overflow-hidden shadow-2xl">
              <div className="w-full md:w-1/2 h-1/2 md:h-full relative rounded-xl overflow-hidden pointer-events-none">
                <Image
                  src="/images/temple_wood.png"
                  alt=" Kyoto temple wooden pillar grain"
                  fill
                  className="object-cover filter grayscale contrast-125 brightness-[0.8]"
                />
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center text-sand gap-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-sage">02 // NOBLE PATINA</span>
                <h4 className="font-serif text-3xl font-light">Koko (枯高)</h4>
                <p className="font-sans text-xs md:text-sm font-light leading-relaxed text-sage/90 max-w-sm">
                  The wooden pillars of ancient Kyoto shrines remain unvarnished. Centuries of storms, heat, and passing touches have grooved and polished their textures, creating a noble patina of time.
                </p>
              </div>
            </div>

            {/* Panel 3: Zen Moss Garden */}
            <div className="w-[85vw] md:w-[70vw] shrink-0 h-[60vh] md:h-[65vh] flex flex-col md:flex-row items-center gap-8 md:gap-12 relative glass-panel rounded-[2rem] p-6 md:p-12 overflow-hidden shadow-2xl">
              <div className="w-full md:w-1/2 h-1/2 md:h-full relative rounded-xl overflow-hidden pointer-events-none">
                <Image
                  src="/images/moss_garden.png"
                  alt="Stone pathways in a Kyoto Zen garden covered in moss"
                  fill
                  className="object-cover filter grayscale contrast-125 brightness-[0.8]"
                />
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center text-sand gap-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-sage">03 // SOFT SOLITUDE</span>
                <h4 className="font-serif text-3xl font-light">Sabishisa (寂さ)</h4>
                <p className="font-sans text-xs md:text-sm font-light leading-relaxed text-sage/90 max-w-sm">
                  In rock gardens, green moss quietly colonizes raw gravel paths. It grows in solitary silence, demonstrating how natural life reclaims geometry and structures with comforting softness.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ---------------- SECTION 4: NARRATIVE ("THE TRANSITION") ---------------- */}
      <section 
        id="narrative-section" 
        ref={narrativeRef}
        className="relative min-h-screen w-full py-32 md:py-48 flex flex-col justify-center items-center px-6 md:px-16 z-20"
      >
        {/* Parallax Botanical Background Layer */}
        <div className="absolute right-[5vw] top-[15vh] w-[200px] h-[300px] opacity-[0.15] pointer-events-none z-10 botanical-parallax">
          <svg viewBox="0 0 100 150" className="w-full h-full stroke-current text-sage fill-none stroke-[0.5]">
            {/* Elegant organic branch path drawing */}
            <path d="M 50,140 Q 60,90 40,40 M 40,40 Q 30,20 15,10 M 40,40 Q 55,25 75,15 M 54,80 Q 75,70 85,55 M 48,100 Q 25,95 15,80 M 44,60 Q 20,50 10,35 M 43,50 Q 65,40 78,28" />
            <circle cx="15" cy="10" r="1.5" className="fill-sage" />
            <circle cx="75" cy="15" r="1.5" className="fill-sage" />
            <circle cx="85" cy="55" r="1.5" className="fill-sage" />
            <circle cx="15" cy="80" r="1.5" className="fill-sage" />
            <circle cx="10" cy="35" r="1.5" className="fill-sage" />
          </svg>
        </div>

        <div className="absolute left-[5vw] bottom-[15vh] w-[200px] h-[300px] opacity-[0.15] pointer-events-none z-10 botanical-parallax">
          <svg viewBox="0 0 100 150" className="w-full h-full stroke-current text-sage fill-none stroke-[0.5]">
            <path d="M 50,10 Q 40,60 60,110 M 60,110 Q 70,130 85,140 M 60,110 Q 45,125 25,135 M 46,70 Q 25,80 15,95 M 52,50 Q 75,55 85,70 M 56,90 Q 80,100 90,115" />
            <circle cx="85" cy="140" r="1.5" className="fill-sage" />
            <circle cx="25" cy="135" r="1.5" className="fill-sage" />
            <circle cx="15" cy="95" r="1.5" className="fill-sage" />
            <circle cx="85" cy="70" r="1.5" className="fill-sage" />
            <circle cx="90" cy="115" r="1.5" className="fill-sage" />
          </svg>
        </div>

        {/* Narrative Content Container */}
        <div className="max-w-4xl w-full text-center relative z-20 flex flex-col items-center">
          
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] mb-8 text-sage flex items-center gap-2">
            <Eye className="w-3.5 h-3.5" />
            CHAPTER 02 / THE TRANSITION
          </span>

          <h2 className="narrative-text font-serif text-4xl sm:text-5xl md:text-7xl font-normal leading-tight tracking-tight mb-8">
            Embracing the flow of time and transience.
          </h2>

          <p className="narrative-text font-serif text-lg sm:text-xl md:text-2xl italic font-light max-w-2xl leading-relaxed text-sage mb-12">
            “Nothing lasts, nothing is finished, and nothing is perfect.”
          </p>

          <p className="narrative-text font-sans text-xs sm:text-sm font-light max-w-xl leading-relaxed opacity-80 mb-16">
            We do not seek the flawless. We celebrate the crack in the hand-thrown clay bowl, the weathered knots of the pine wood, the creeping green lichen reclaiming stone walls. There is a deep, ancient quietness in acknowledging the world exactly as it is.
          </p>
          
          {/* Return Top Button */}
          <motion.button
            onClick={handleScrollToTop}
            className="group flex flex-col items-center gap-3 cursor-pointer py-4 interactive"
            data-cursor-text="Top"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-12 h-12 rounded-full border border-sage/40 flex items-center justify-center relative overflow-hidden group-hover:border-foreground/80 transition-colors">
              <RefreshCw className="w-4 h-4 text-sage group-hover:text-foreground group-hover:rotate-180 transition-all duration-700" />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-sage group-hover:text-foreground transition-colors">
              RETURN TO GENESIS
            </span>
          </motion.button>

        </div>
      </section>

      {/* ---------------- FOOTER SYSTEM ---------------- */}
      <footer className="w-full border-t border-white/5 py-12 px-6 md:px-16 z-20 flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-0 bg-transparent text-sage text-[10px] font-mono tracking-widest max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <span>© {new Date().getFullYear()} WABI-SABI NATURE.</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground transition-colors">AWWWARDS ’26</a>
          <a href="#" className="hover:text-foreground transition-colors">FWA STYLE</a>
          <a href="#" className="hover:text-foreground transition-colors">GITHUB</a>
        </div>
      </footer>

    </div>
  );
}
