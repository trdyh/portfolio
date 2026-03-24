import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import Container from './Container';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-24 pb-12 md:pt-32 md:pb-20 relative overflow-hidden">
      {/* Soft Ambient Background Globs */}
      <div className="absolute top-10 left-0 w-96 h-96 bg-purple-300 dark:bg-purple-900/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-40 animate-blob"></div>
      <div className="absolute top-40 right-10 w-96 h-96 bg-blue-300 dark:bg-blue-900/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-40 animate-blob animation-delay-2000"></div>

      <Container className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 relative z-10">
        
        {/* Left: Content Area (Full width on mobile, 1/2 on desktop) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-5 md:gap-6 text-center md:text-left items-center md:items-start space-y-1 md:space-y-0"
        >
          {/* 1. Welcome badge */}
          <div className="inline-block px-5 py-2 clay-card-sm w-max relative z-20">
            <span className="text-sm font-bold tracking-widest text-primary uppercase">
              Welcome to my portfolio
            </span>
          </div>

          {/* 2. Profile circular photo - Mobile ONLY */}
          <div className="md:hidden relative flex justify-center items-center my-6">
             {/* Glow behind mobile image */}
             <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 via-pink-400 to-blue-600 blur-2xl rounded-full scale-110 opacity-30 animate-pulse"></div>
             
             {/* Circular Image Frame (Mobile Size: w-40 h-40) */}
             <div className="w-40 h-40 rounded-full flex items-center justify-center p-2 relative z-10 border border-white/50 dark:border-gray-700/50 backdrop-blur-md bg-white/30 dark:bg-gray-800/30 shadow-lg">
               <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 flex flex-col items-center justify-center overflow-hidden relative shadow-inner">
                  <span className="text-4xl text-gray-300 dark:text-gray-600 mb-1">📸</span>
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold tracking-widest uppercase">Photo Area</span>
               </div>
             </div>
          </div>
          
          {/* 3. "Hi, I'm" & 4. Name */}
          <h1 className="flex flex-col gap-1 md:gap-2">
            <span className="text-lg md:text-4xl font-light text-gray-500 dark:text-gray-400">Hi, I'm</span>
            <span className="text-3xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 leading-tight py-2">
              Akanksha Kumari
            </span>
          </h1>
          
          {/* 5. Role */}
          <h2 className="text-xl md:text-3xl font-semibold tracking-wide text-gray-700 dark:text-gray-200">
            Full Stack Developer
          </h2>
          
          {/* 6. Description */}
          <p className="text-sm md:text-lg text-gray-600 dark:text-gray-300 max-w-md leading-relaxed px-4 md:px-0">
            I build elegant, intuitive, and highly responsive web applications, turning complex problems into beautiful, functional digital solutions.
          </p>
          
          {/* 7. & 8. Buttons - Stacked on mobile */}
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 mt-4 w-full md:w-auto px-4 md:px-0">
            <a href="/Akansha-Kumari.pdf" className="clay-btn-primary w-full md:w-auto bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] justify-center" download>
              <FiDownload size={20} /> Download Resume
            </a>
            <a href="#projects" className="clay-btn w-full md:w-auto hover:scale-105 hover:shadow-xl transition-all duration-300 justify-center">
              View Work <FiArrowRight size={20} />
            </a>
          </div>
        </motion.div>

        {/* Right: Visual Image Container - Desktop ONLY */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="hidden md:flex relative justify-center items-center mt-0"
        >
           {/* Blob behind image for glow effect */}
           <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 via-pink-400 to-blue-600 dark:from-purple-900/40 dark:via-pink-900/20 dark:to-blue-900/40 blur-3xl rounded-full scale-110 opacity-30 animate-pulse"></div>

           {/* Circular Image Frame (Desktop Size: w-450) */}
           <div className="w-[450px] h-[450px] rounded-full flex items-center justify-center p-4 relative z-10 border border-white/50 dark:border-gray-700/50 backdrop-blur-md bg-white/30 dark:bg-gray-800/30 shadow-[10px_10px_30px_rgba(163,177,198,0.4),-10px_-10px_30px_rgba(255,255,255,0.7)] dark:shadow-[10px_10px_30px_rgba(0,0,0,0.5),-10px_-10px_30px_rgba(255,255,255,0.02)] transition-transform duration-500 hover:scale-105 group">
             
             {/* Image Inner Container (Circular Clip) */}
             <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 flex flex-col items-center justify-center overflow-hidden relative shadow-inner dark:shadow-[inset_0_2px_15px_rgba(0,0,0,0.4)] transition-all duration-500">
               <img src='/profile.jpeg'></img>
             </div>
           </div>
          
           {/* Stacked Tech Cards */}
           <motion.div 
             animate={{ y: [-5, 5, -5] }}
             transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
             className="absolute top-8 -right-8 px-5 py-3 flex items-center gap-3 backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 rounded-xl z-20 border border-white/60 dark:border-gray-700/60 shadow-[0_8px_30px_rgba(0,0,0,0.12)] cursor-default hover:scale-110 transition-transform"
           >
              <div className="text-xl">🚀</div>
              <span className="text-sm font-bold tracking-wide text-gray-800 dark:text-white whitespace-nowrap">React Developer</span>
           </motion.div>
          
           <motion.div 
             animate={{ y: [5, -5, 5] }}
             transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
             className="absolute bottom-10 -left-12 px-5 py-3 flex items-center gap-3 backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 rounded-xl z-20 border border-white/60 dark:border-gray-700/60 shadow-[0_8px_30px_rgba(0,0,0,0.12)] cursor-default hover:scale-110 transition-transform"
           >
             <span className="text-sm font-bold tracking-wide text-gray-800 dark:text-white whitespace-nowrap">Node & PHP</span>
             <div className="text-xl">⚙️</div>
           </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;
