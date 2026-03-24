import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import Container from './Container';

const projectsData = [
  {
    title: "Smart Crop Advisory System",
    description: "A comprehensive weather-based crop recommendation system to help farmers choose the best crops for their region based on real-time data.",
    tech: ["React", "Node.js", "MongoDB", "Weather API"],
    github: "https://github.com/trdyh/Real-Time-Weather-Data-and-intelligent-Crop-Advisory-System.git",
    live: "#"
  },
  {
    title: "Coupon Management System",
    description: "Dynamic coupon generation and tracking platform that enables businesses to create, manage, and monitor discount campaigns effectively.",
    tech: ["HTML", "CSS", "JavaScript", "Php"],
    github: "https://github.com/trdyh/dynamic-coupon.git",
    live: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 md:py-20 relative">
      <Container>
        <div className="flex flex-col items-center mb-16 text-center">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
           >
             <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">Featured Projects</h2>
             <div className="w-24 h-1.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mx-auto"></div>
             <p className="mt-6 text-gray-600 dark:text-gray-400 text-lg max-w-2xl leading-relaxed">
               Some of my recent work showcasing my ability to solve real-world problems with code.
             </p>
           </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.1, duration: 0.5 }}
               whileHover={{ y: -8 }}
               className="clay-card p-8 group relative overflow-hidden flex flex-col border border-white/40 dark:border-gray-700/40"
             >
               <div className="flex justify-between items-start mb-6">
                 <div className="clay-card-sm p-3 inline-block border border-white/40 dark:border-gray-700/40 bg-white/50 dark:bg-gray-800/50">
                    <span className="text-3xl">📁</span>
                 </div>
                 <div className="flex gap-3">
                   <a href={project.github} className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors hover:scale-110 p-2">
                     <FiGithub size={24} />
                   </a>
                   <a href={project.live} className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors hover:scale-110 p-2">
                     <FiExternalLink size={24} />
                   </a>
                 </div>
               </div>
               
               <h3 className="text-2xl font-bold tracking-wide text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
               <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed flex-grow">
                 {project.description}
               </p>
               
               <div className="flex flex-wrap gap-2 mt-auto">
                 {project.tech.map((tech, i) => (
                   <span key={i} className="text-xs font-bold tracking-wide text-primary bg-purple-100/50 dark:bg-purple-900/30 px-3 py-1.5 rounded-full border border-purple-200/50 dark:border-purple-800/50">
                     {tech}
                   </span>
                 ))}
               </div>
             </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
