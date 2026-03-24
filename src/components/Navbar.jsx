import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import Container from './Container';

const Navbar = ({ isDarkMode, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 backdrop-blur-md bg-[#eef2f6]/80 dark:bg-[#1a1b26]/80 shadow-sm' : 'py-6 bg-transparent'}`}
    >
      <Container className="flex justify-between items-center">
        <a href="#home" className="text-5xl font-bold tracking-tighter text-gray-800 dark:text-gray-100">
          AK<span className="text-primary">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="font-medium text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          
          <div className="h-6 w-px bg-gray-300 dark:bg-gray-700"></div>

          <button 
            onClick={toggleTheme} 
            className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>

          <a href="#contact" className="clay-btn text-sm px-5 py-2">Let's Talk</a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={toggleTheme} 
            className="text-gray-600 dark:text-gray-400 p-2"
          >
            {isDarkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
          
          <button 
            className="text-gray-700 dark:text-gray-300 p-2 clay-card-sm flex items-center justify-center"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </Container>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="md:hidden absolute top-full left-0 w-full px-6 pb-6 pt-2 bg-[#eef2f6] dark:bg-[#1a1b26] shadow-xl border-t border-white/50 dark:border-gray-800/50"
        >
          <div className="flex flex-col gap-2 clay-card p-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-medium text-gray-700 dark:text-gray-300 hover:text-primary p-3 border-b border-gray-200/50 dark:border-gray-800/50"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsOpen(false)} className="mt-4 clay-btn text-center justify-center">Let's Talk</a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
