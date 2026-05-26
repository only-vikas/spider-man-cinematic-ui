"use client";

import React, { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { motion } from "motion/react";

const Embers = () => {
  const [embers, setEmbers] = useState<
    { id: number; x: number; y: number; size: number; delay: number; duration: number }[]
  >([]);

  useEffect(() => {
    // Generate scattered cinematic embers on the client side to avoid hydration mismatch
    let isMounted = true;
    setTimeout(() => {
      if (!isMounted) return;
      const generated = Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2.5 + 1,
        delay: Math.random() * 5,
        duration: Math.random() * 4 + 3,
        animX: Math.random() * 40 - 20,
        animOpacity: Math.random() * 0.8 + 0.2,
      }));
      setEmbers(generated);
    }, 0);
    
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {embers.map((e) => (
        <motion.div
          key={e.id}
          className="absolute rounded-full bg-[#ff7a00]"
          style={{
            width: e.size,
            height: e.size,
            left: `${e.x}%`,
            top: `${e.y}%`,
            boxShadow: "0 0 10px 2px rgba(255, 120, 0, 0.8)",
          }}
          animate={{
            y: [0, -100],
            x: [0, (e as any).animX || 0],
            opacity: [0, (e as any).animOpacity || 0.5, 0],
          }}
          transition={{
            duration: e.duration,
            delay: e.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#020202] via-black to-[#050505] mix-blend-overlay opacity-90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.85)_100%)]" />
    </div>
  );
};

export default function Home() {
  return (
    <main className="relative min-h-[100dvh] bg-[#060606] text-white overflow-hidden font-sans selection:bg-[#d92228] selection:text-white">
      <Embers />

      {/* Absolute Structural Red Lines (Framing UI exactly like the image) */}
      <div className="absolute inset-0 pointer-events-none z-10 w-full h-full">
        {/* Top ceiling line starting past the left title & extending to right */}
        <div className="absolute top-[8%] left-[25%] right-0 h-[2px] bg-[#d92228]" />
        {/* Top vertical notch connecting the top ceiling line */}
        <div className="absolute top-[6%] left-[25%] w-[2px] h-[2%] bg-[#d92228]" />

        {/* Middle left line directly below the main title cluster */}
        <div className="absolute top-[64%] left-0 w-[42%] h-[3px] bg-[#d92228]" />

        {/* Bottom left line acting as footer line */}
        <div className="absolute bottom-[6%] left-0 w-[18%] h-[3px] bg-[#d92228]" />

        {/* Middle right line (frames top of play button) */}
        <div className="absolute top-[60%] right-0 w-[12%] h-[3px] bg-[#d92228]" />

        {/* Bottom right line (frames bottom of play button) */}
        <div className="absolute bottom-[20%] right-0 w-[16%] h-[3px] bg-[#d92228]" />
      </div>

      <div className="relative z-20 w-full h-[100dvh] max-w-screen-2xl mx-auto flex flex-col md:flex-row pb-6">

        {/* CENTERED HERO VIDEO */}
        <div className="absolute top-[40%] md:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] md:w-[45%] max-w-[700px] aspect-video rounded-3xl overflow-hidden border border-[#d92228]/50 shadow-[0_0_80px_rgba(217,34,40,0.25)] z-[25] group mix-blend-screen bg-black/40 pointer-events-auto backdrop-blur-sm">
          <iframe
            src="https://collection.cloudinary.com/dcccyevhe/30455d79e94b57c3280ef0c9f6825fcc"
            className="w-full h-full opacity-80 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-presentation"
          />
        </div>
        
        {/* LEFT COLUMN: Titles & Logos */}
        <div className="flex-[0.6] flex flex-col justify-between pt-[10%] md:pt-[15%] pb-[8%] px-8 md:pl-[8%] relative z-30">
          
          {/* Main Title Block */}
          <div className="inline-flex flex-col self-start w-full">
            {/* Marvel Studios Small Logo */}
            <div className="flex items-center space-x-[1px] ml-2 mb-1.5 opacity-90 transition-opacity hover:opacity-100">
              <span className="bg-[#d92228] text-white text-[10px] font-black px-1.5 py-[1px] tracking-wide uppercase leading-none">
                MARVEL
              </span>
              <span className="border-[1px] border-[#9ca3af] text-white text-[10px] font-medium px-1.5 py-[1px] uppercase leading-none">
                STUDIOS
              </span>
            </div>

            {/* "SPIDER-MAN" Hero Title */}
            <h1 className="text-6xl md:text-[5.5rem] lg:text-[7rem] font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-[#ffedc0] via-[#dca963] to-[#8c6731] drop-shadow-[0_4px_6px_rgba(0,0,0,0.8)] scale-y-[1.15] origin-left uppercase leading-[1.05] pb-1 pr-4">
              SPIDER-MAN
            </h1>

            {/* Subtitle */}
            <h2 className="text-[10px] md:text-[14px] font-medium tracking-[0.35em] uppercase text-gray-100 mt-3 pl-1 select-none">
              The City That Never Sleeps
            </h2>

            {/* Sub-label Block centered underneath locally */}
            <div className="flex flex-col items-center mt-12 md:mt-16 w-full max-w-[320px]">
              <p className="text-[#a0a0a0] text-[8px] md:text-[10px] font-medium tracking-[0.2em] uppercase select-none">
                — Peter Parker —
              </p>
              <p className="text-[#d92228] text-xs md:text-[13px] font-black tracking-[0.25em] uppercase mt-1 drop-shadow-sm select-none">
                Spider-Man
              </p>
            </div>
          </div>

          {/* Logos and Credits Block */}
          <div className="space-y-6 max-w-xl md:mb-6 mt-16">
            
            {/* Visual Studio & Rating Logos */}
            <div className="flex items-center space-x-6 opacity-80 cursor-default">
              {/* Marvel Brand Box */}
              <div className="border-[1.5px] border-white px-2 py-[2px] font-black text-[17px] tracking-[0.02em] leading-tight flex items-center justify-center">
                MARVEL
              </div>
              
              {/* PG-13 Box */}
              <div className="border-[1.5px] border-white flex flex-col items-center justify-center px-[6px] py-[2px] min-w-[50px] min-h-[30px] select-none">
                <span className="text-white text-[12px] font-black text-center tracking-wide leading-none">
                   PG-13
                </span>
                <div className="h-[1.5px] w-full bg-white opacity-40 my-[1px]"></div>
                <span className="text-[3.5px] text-center leading-[1.2] opacity-80 tracking-widest uppercase truncate max-w-[40px]">
                  Some material
                </span>
              </div>
              
              {/* Columbia Pictures Stack */}
              <div className="flex flex-col text-[8.5px] font-black tracking-[0.1em] leading-[1.1] items-start">
                <span>COLUMBIA</span>
                <span>PICTURES</span>
                <span className="text-[4px] font-normal tracking-wide opacity-70 mt-1 uppercase">A Sony Company</span>
              </div>
            </div>

            {/* Footer Cast Info */}
            <div className="text-[10px] md:text-[12px] text-gray-400 font-medium tracking-wide">
              Stars: Tom Holland, Michael Keaton, Robert Downey Jr. 
              <br className="md:hidden" />
              <span className="hidden md:inline"> | </span> 
              <span className="text-[#d92228] hover:text-[#ff4e53] transition-colors cursor-pointer select-none">
                See full cast & crew -
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Description & Action */}
        <div className="flex-[0.4] flex flex-col justify-between pt-[15%] md:pt-[12%] pb-[14%] px-8 md:pr-[6%] md:items-end text-left md:text-right relative z-30">
          
          {/* Paragraph and Stylized "15" Logo */}
          <div className="w-full max-w-[340px] md:ml-auto mt-6 md:mt-0">
            <div className="text-gray-300 text-lg md:text-[28px] font-light mb-4 flex md:justify-end items-start select-none font-serif">
              <span className="font-medium mr-[1px]">1</span>
              <sup className="text-[14px] mt-[4px]">5</sup>
            </div>
            
            <p className="text-gray-200 text-xs md:text-[13px] leading-[1.9] tracking-wide max-w-[300px] md:ml-auto selection:bg-white selection:text-black font-medium text-left md:text-right">
              With amazing spider-like abilities, teenage science whiz Peter Parker fights crime and dreams of becoming an Avenger as Spider-Man.
            </p>
          </div>

          {/* Action Button Container */}
          <div className="w-full flex md:justify-end mr-0 md:mr-[8%] md:-mb-[18%]">
            <button className="group w-[60px] h-[60px] md:w-[68px] md:h-[68px] rounded-full bg-gradient-to-br from-[#ff3b3b] via-[#e50914] to-[#a30000] flex items-center justify-center shadow-[0_0_35px_8px_rgba(229,9,20,0.5)] hover:scale-110 hover:shadow-[0_0_45px_12px_rgba(229,9,20,0.8)] transition-all duration-300 pointer-events-auto">
              <Play className="w-5 h-5 md:w-[26px] md:h-[26px] ml-1 fill-white text-white group-hover:scale-110 transition-transform duration-300" />
            </button>
          </div>
          
        </div>
      </div>
    </main>
  );
}
