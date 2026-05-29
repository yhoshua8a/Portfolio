// src/components/organisms/AboutSection/AboutSection.jsx
import React from 'react';
import profileImg from '../../../assets/profile.jpeg'; 

export const AboutSection = () => {
  return (
    <section id="about" className="w-full min-h-[calc(100vh-4rem)] flex items-center py-12 md:py-20 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* LEFT COLUMN: Text & Actions */}
        <div className="md:col-span-7 flex flex-col justify-center text-left order-2 md:order-1">
          
          {/* Terminal Style Status Tag */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-5 h-5 rounded-full bg-brand animate-pulse shadow-[0_0_16px_4px_rgba(59,130,246,0.4)]"></span>
            <span className="text-brand font-mono text-xs md:text-sm tracking-wider uppercase text-[#3b82f6]">
             SYSTEM_STATUS: READY // SOFTWARE ENGINEERING
            </span>
          </div>
          
          {/* Main Title with Roles Animation Redesign */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-content-primary font-sans leading-tight">
            Hi, I'm Yhoshua
            {/* Wrapper for the inline text rotator */}
            <span className="flex flex-wrap items-center gap-x-3">
              <span className="inline-flex flex-col h-[1.1em] overflow-hidden relative">
                {/* The rolling list container featuring the modern gradient syntax */}
                <span className="flex flex-col animate-text-slide text-left bg-linear-to-r from-brand via-cyan-400 to-brand bg-clip-text text-transparent">
                  <span className="whitespace-nowrap">a Frontend Engineer</span>
                  <span className="whitespace-nowrap">a Fullstack Developer</span>
                  <span className="whitespace-nowrap">an UX Engineer</span>
                  <span className="whitespace-nowrap">a Tech Consultant</span>
                </span>
              </span>
            </span>
            Building high-scale systems.
          </h2>
          
          {/* Description */}
          <p className="mt-6 text-base md:text-lg text-content-secondary leading-relaxed max-w-xl">
            Specialized in designing and implementing robust Frontend architectures. 
            Passionate about optimization, JavaScript engine mechanics, Design Systems,
            efficient data structures, and high-performance applications.
          </p>
          
          {/* Interactive Buttons Container */}
          <div className="mt-8 flex flex-wrap gap-4 items-center">
            {/* Primary Button: Download CV */}
            <a 
              href="/resume.pdf" 
              download
              className="group relative inline-flex items-center justify-center bg-brand text-canvas font-medium text-sm md:text-base px-6 py-3 rounded-lg overflow-hidden transition-all duration-300 shadow-lg shadow-brand/10 hover:shadow-brand/30 hover:-translate-y-1 active:translate-y-0"
            >
              <span className="absolute inset-0 w-full h-full bg-linear-to-r from-cyan-400 to-[#3b82f6] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"></span>
              <span className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shine"></span>
              <span className="relative flex items-center gap-2 text-white font-semibold">
                Download CV
                <svg className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
            </a>
            
            {/* Secondary Button: Contact Me */}
            <a 
              href="#contact" 
              className="group relative inline-flex items-center justify-center border border-brand-muted/80 bg-transparent text-content-primary font-medium text-sm md:text-base px-6 py-3 rounded-lg overflow-hidden transition-all duration-300 hover:border-brand hover:-translate-y-1 active:translate-y-0"
            >
              <span className="absolute inset-0 w-full h-full bg-brand scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 rounded-full group-hover:rounded-none transition-all duration-300 ease-out origin-center z-0"></span>
              <span className="relative z-10 transition-colors duration-300 group-hover:text-canvas font-semibold flex items-center gap-2">
                Contact Me
                <svg className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: Holographic Image Grid */}
        <div className="md:col-span-5 flex justify-center items-center order-1 md:order-2">
          <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 aspect-square group">
            <div className="absolute inset-0 rounded-full border border-dashed border-brand/40 animate-spin-slow group-hover:border-brand transition-colors duration-500"></div>
            <div className="absolute inset-2 rounded-full bg-linear-to-tr from-brand to-cyan-500 opacity-10 blur-xl transition-all duration-500 group-hover:opacity-30 group-hover:scale-105"></div>
            
            {/* Standard fractional height (h-0.5) verified for Tailwind v4 */}
            <div className="absolute top-0 left-0 w-full h-0.5 bg-cyan-400 opacity-0 group-hover:opacity-100 group-hover:animate-scan z-20 shadow-[0_0_10px_#22d3ee]"></div>
            
            <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-brand-muted bg-canvas p-1 group-hover:border-brand transition-all duration-500 z-10">
              <img 
                src={profileImg} 
                alt="Developer Profile" 
                className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-brand/10 mix-blend-color group-hover:opacity-0 transition-opacity duration-500"></div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};