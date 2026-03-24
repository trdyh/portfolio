import React from 'react';
import { motion } from 'framer-motion';
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaNodeJs, FaReact, FaPhp, FaGithub, FaFigma } from 'react-icons/fa';
import { SiJavascript, SiBootstrap, SiExpress, SiMongodb, SiMysql } from 'react-icons/si';
import Container from './Container';

const skillsData = [
  {
    category: "Languages",
    skills: [
      { name: "JavaScript", icon: <SiJavascript color="#f7df1e" />, level: "Advanced", hot: false },
      { name: "Java", icon: <FaJava color="#5382a1" />, level: "Intermediate", hot: false },
      { name: "Python", icon: <FaPython color="#3776ab" />, level: "Intermediate", hot: false },
      { name: "PHP", icon: <FaPhp color="#777bb4" />, level: "Intermediate", hot: false }
    ]
  },
  {
    category: "Frontend",
    skills: [
      { name: "React", icon: <FaReact color="#61dafb" />, level: "Advanced", hot: true },
      { name: "HTML5", icon: <FaHtml5 color="#e34f26" />, level: "Advanced", hot: false },
      { name: "CSS3", icon: <FaCss3Alt color="#1572b6" />, level: "Advanced", hot: false },
      { name: "Bootstrap", icon: <SiBootstrap color="#7952b3" />, level: "Intermediate", hot: false }
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: <FaNodeJs color="#339933" />, level: "Advanced", hot: true },
      { name: "Express", icon: <SiExpress color="#000000" darkColor="#ffffff" />, level: "Intermediate", hot: false },
      { name: "PHP", icon: <FaPhp color="#777bb4" />, level: "Intermediate", hot: false }
    ]
  },
  {
    category: "Tools & DB",
    skills: [
      { name: "MongoDB", icon: <SiMongodb color="#47a248" />, level: "Advanced", hot: true },
      { name: "MySQL", icon: <SiMysql color="#4479a1" />, level: "Intermediate", hot: false },
      { name: "GitHub", icon: <FaGithub color="#181717" darkColor="#ffffff" />, level: "Advanced", hot: false },
      { name: "Figma", icon: <FaFigma color="#f24e1e" />, level: "Intermediate", hot: false }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-16 md:py-20 bg-black/5 dark:bg-white/5 backdrop-blur-3xl overflow-hidden relative">
      <Container>
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">Technical Skills</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mx-auto"></div>
          <p className="mt-6 text-gray-600 dark:text-gray-400 text-lg max-w-2xl leading-relaxed">
             A comprehensive overview of the technologies I work with to build robust, modern web applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillsData.map((group, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="clay-card p-6 md:p-8 flex flex-col border border-white/40 dark:border-gray-700/40"
            >
              <h3 className="text-xl font-bold tracking-wide text-gray-800 dark:text-gray-100 mb-6 w-full border-b border-gray-200/80 dark:border-gray-700 pb-3">
                 {group.category}
              </h3>
              
              <div className="flex flex-col gap-4 w-full">
                {group.skills.map((skill, i) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.05 }}
                    className={`group flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-lg border cursor-default ${skill.hot ? 'border-primary/40 dark:border-primary/40 hover:shadow-primary/20' : 'border-gray-100 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-500'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-3xl p-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 group-hover:scale-110 transition-transform duration-300 drop-shadow-sm flex items-center justify-center relative">
                        {/* Render Icon logic to handle dark mode exceptions */}
                        {React.cloneElement(skill.icon, {
                          className: skill.icon.props.darkColor ? "text-black dark:text-white" : "",
                          color: skill.icon.props.darkColor ? "currentColor" : skill.icon.props.color
                        })}
                      </div>
                      
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-800 dark:text-gray-100 group-hover:text-primary transition-colors flex items-center gap-2">
                          {skill.name} 
                          {skill.hot && (
                            <span className="flex h-2 w-2 relative">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                          )}
                        </span>
                        <span className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wider uppercase mt-0.5">
                          {skill.level}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;
