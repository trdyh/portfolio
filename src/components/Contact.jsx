import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import Container from './Container';

const Contact = () => {
  return (
    <section id="contact" className="py-16 md:py-20 relative overflow-hidden">
      <Container>
        <div className="flex flex-col items-center mb-16 text-center">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
           >
             <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">Get In Touch</h2>
             <div className="w-24 h-1.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mx-auto"></div>
           </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Let's Connect</h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-10 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be a part of your visions. Feel free to reach out via email or social platforms!
            </p>
            
            <div className="flex flex-col gap-6">
              <a href="mailto:jhaakanksha60@gmail.com" className="flex items-center gap-5 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors w-max group">
                <div className="clay-card-sm p-4 text-primary border border-white/40 dark:border-gray-700/40 group-hover:scale-110 transition-transform">
                  <FiMail size={24} />
                </div>
                <span className="text-lg font-semibold tracking-wide">jhaakanksha60@gmail.com</span>
              </a>
              <a href="https://www.linkedin.com/in/akankshakumari11/" className="flex items-center gap-5 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors w-max group">
                <div className="clay-card-sm p-4 text-primary border border-white/40 dark:border-gray-700/40 group-hover:scale-110 transition-transform">
                  <FiLinkedin size={24} />
                </div>
                <span className="text-lg font-semibold tracking-wide">linkedin.com/in/akanksha</span>
              </a>
              <a href="https://github.com/trdyh" className="flex items-center gap-5 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors w-max group">
                <div className="clay-card-sm p-4 text-primary border border-white/40 dark:border-gray-700/40 group-hover:scale-110 transition-transform">
                  <FiGithub size={24} />
                </div>
                <span className="text-lg font-semibold tracking-wide">github.com/akanksha</span>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="clay-card p-10 border border-white/40 dark:border-gray-700/40"
          >
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold tracking-wide mb-2 pl-2">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-[#f4f7fb] dark:bg-gray-800/80 border border-transparent dark:border-gray-700 outline-none px-6 py-4 rounded-2xl shadow-inner text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/40 transition-all font-medium"
                  placeholder="Akanksha"
                />
              </div>
              <div>
                 <label className="block text-gray-700 dark:text-gray-300 font-bold tracking-wide mb-2 pl-2">Email</label>
                 <input 
                   type="email" 
                   className="w-full bg-[#f4f7fb] dark:bg-gray-800/80 border border-transparent dark:border-gray-700 outline-none px-6 py-4 rounded-2xl shadow-inner text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/40 transition-all font-medium"
                   placeholder="akanksha@gmail.com"
                 />
              </div>
              <div>
                 <label className="block text-gray-700 dark:text-gray-300 font-bold tracking-wide mb-2 pl-2">Message</label>
                 <textarea 
                   rows="4"
                   className="w-full bg-[#f4f7fb] dark:bg-gray-800/80 border border-transparent dark:border-gray-700 outline-none px-6 py-4 rounded-2xl shadow-inner text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/40 transition-all resize-none font-medium"
                   placeholder="Your message here..."
                 ></textarea>
              </div>
              <button className="clay-btn-primary w-full mt-4 justify-center text-lg py-4 border border-white/20">
                Send Message <FiSend className="ml-2" />
              </button>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
