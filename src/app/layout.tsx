import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import CursorFollower from "@/components/CursorFollower";
import AmbientWidget from "@/components/AmbientWidget";

// Elegant display Serif font for titles
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// Clean geometric Sans-Serif font for telemetry and paragraphs
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Wabi-Sabi Nature | An Immersive Interactive Narrative",
  description: "Experience the profound beauty of impermanence, asymmetry, and fluid nature. Built with Next.js, Framer Motion, and GSAP.",
  keywords: ["wabi-sabi", "nature", "interactive storytelling", "creative web design", "GSAP ScrollTrigger", "Framer Motion"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans select-none overflow-x-hidden">
        {/* Grain overlay for paper-like organic texture */}
        <div className="grain-overlay" />
        
        {/* Global SVG Filters for wabi-sabi displacement and morphing */}
        <svg className="absolute w-0 h-0 pointer-events-none opacity-0" aria-hidden="true">
          <defs>
            <filter id="wabi-sabi-wobble">
              <feTurbulence 
                type="fractalNoise" 
                baseFrequency="0.012" 
                numOctaves="3" 
                result="noise" 
                seed="3" 
              />
              <feDisplacementMap 
                in="SourceGraphic" 
                in2="noise" 
                scale="18" 
                xChannelSelector="R" 
                yChannelSelector="G" 
              />
            </filter>
          </defs>
        </svg>

        {/* Smooth Scrolling Provider and Cursor Follower */}
        <LenisProvider>
          <CursorFollower />
          <AmbientWidget />
          <main className="flex-grow flex flex-col relative">
            {children}
          </main>
        </LenisProvider>
      </body>
    </html>
  );
}
