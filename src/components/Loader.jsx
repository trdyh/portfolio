import React from 'react';
import { motion } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const Loader = () => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#eef2f6]/95 dark:bg-[#1a1b26]/95 backdrop-blur-xl"
    >
      <div className="relative flex flex-col items-center">
        {/* Soft Glowing Background Blob behind Loader */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-400/40 dark:bg-purple-600/40 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Lottie Animation */}
        <div className="w-64 h-64 md:w-80 md:h-80 relative z-10">
          <DotLottieReact
            src="/akuu.lottie"
            loop
            autoplay
          />
        </div>
        
        {/* Animated Loading Text */}
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-[-20px] text-sm md:text-base font-bold tracking-[0.2em] text-gray-500 dark:text-gray-400 uppercase relative z-10"
        >
          Preparing Experience...
        </motion.p>
      </div>
    </motion.div>
  );
};

export default Loader;
