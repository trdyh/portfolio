import React from 'react';
import { motion } from 'framer-motion';
import Container from './Container';

const About = () => {
  return (
    <section id="about" className="py-16 md:py-20 relative overflow-hidden">
      <Container>
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">About Me</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mx-auto"></div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="clay-card p-10 relative z-10 border border-white/40 dark:border-gray-700/40"
          >
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Who am I?</h3>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
              I am a passionate <span className="font-bold text-gradient">Full Stack Developer</span> focused on building impactful, efficient, and scalable digital solutions. With a strong foundation in both frontend and backend technologies, I construct rich user experiences wrapped around robust server-side architecture.
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              I thrive on solving real-world problems through code, continuously learning new technologies, and applying my skills in modern frameworks to create beautiful seamless web software.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-8"
          >
            <div className="clay-card-sm p-6 text-center flex flex-col items-center justify-center aspect-square border border-white/40 dark:border-gray-700/40 hover:-translate-y-2 transition-transform duration-300">
              <span className="text-5xl font-extrabold text-primary mb-3">3+</span>
              <span className="text-gray-700 dark:text-gray-300 font-semibold tracking-wide">Projects Built</span>
            </div>
            <div className="clay-card-sm p-6 text-center flex flex-col items-center justify-center aspect-square mt-10 border border-white/40 dark:border-gray-700/40 hover:-translate-y-2 transition-transform duration-300">
              <span className="text-5xl font-extrabold text-blue-500 mb-3">10+</span>
              <span className="text-gray-700 dark:text-gray-300 font-semibold tracking-wide">Tech Skills</span>
            </div>
            <div className="clay-card-sm p-6 text-center flex flex-col items-center justify-center aspect-square -mt-10 border border-white/40 dark:border-gray-700/40 hover:-translate-y-2 transition-transform duration-300">
              <span className="text-5xl font-extrabold text-indigo-500 mb-3">100%</span>
              <span className="text-gray-700 dark:text-gray-300 font-semibold tracking-wide">Commitment</span>
            </div>
            <div className="clay-card-sm p-6 text-center flex flex-col items-center justify-center aspect-square border border-white/40 dark:border-gray-700/40 hover:-translate-y-2 transition-transform duration-300">
              <span className="text-5xl font-extrabold text-teal-500 mb-3">24/7</span>
              <span className="text-gray-700 dark:text-gray-300 font-semibold tracking-wide">Learner</span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default About;
