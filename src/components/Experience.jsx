import React from 'react';
import { motion } from 'framer-motion';
import Container from './Container';

const experienceData = [
  {
    role: "Trainee - C++ & Data Structures",
    organization: "CSE Pathsala",
    duration: "May 2023 - Aug 2023",
    bullets: [
      "Completed an intensive training program focused on core computer science concepts.",
      "Gained profound knowledge of memory management, object-oriented programming, and complex data structures.",
      "Implemented algorithms to optimize time and space complexity."
    ]
  },
  {
    role: "Participant",
    organization: "Code-A-Haunt Hackathon",
    duration: "October 2023",
    bullets: [
      "Collaborated with a team in a fast-paced environment to build an innovative solution under strict time constraints.",
      "Gained practical experience in teamwork, rapid prototyping, and dynamic problem-solving.",
      "Presented the final working prototype to judges and fellow developers."
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-16 md:py-20 bg-black/5 dark:bg-white/5 backdrop-blur-3xl">
      <Container>
        <div className="flex flex-col items-center mb-16 text-center">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
           >
             <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">Experience & Learnings</h2>
             <div className="w-24 h-1.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mx-auto"></div>
           </motion.div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
           {experienceData.map((exp, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="clay-card p-8 flex flex-col md:flex-row gap-8 relative border border-white/40 dark:border-gray-700/40"
             >
               <div className="md:w-1/3 border-b md:border-b-0 md:border-r border-gray-200/50 dark:border-gray-700/50 pb-6 md:pb-0 md:pr-8 flex flex-col justify-center">
                 <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white leading-tight">{exp.role}</h3>
                 <p className="text-primary font-bold mt-2 tracking-wide">{exp.organization}</p>
                 <div className="mt-3 inline-block bg-white/50 dark:bg-gray-800/50 px-3 py-1 rounded-full border border-gray-200/50 dark:border-gray-700/50 w-max">
                   <p className="text-xs text-gray-600 dark:text-gray-400 font-semibold tracking-widest uppercase">{exp.duration}</p>
                 </div>
               </div>
               <div className="md:w-2/3 flex flex-col justify-center">
                 <ul className="text-gray-600 dark:text-gray-300 leading-relaxed space-y-3">
                   {exp.bullets.map((bullet, i) => (
                     <li key={i} className="flex items-start gap-3">
                       <span className="text-primary mt-1.5 text-xs">◆</span>
                       <span>{bullet}</span>
                     </li>
                   ))}
                 </ul>
               </div>
             </motion.div>
           ))}
        </div>
      </Container>
    </section>
  );
};

export default Experience;
