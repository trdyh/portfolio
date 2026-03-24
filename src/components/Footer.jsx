import React from 'react';
import { FiHeart } from 'react-icons/fi';
import Container from './Container';

const Footer = () => {
  return (
    <footer className="py-8 bg-black/5 dark:bg-white/5 backdrop-blur-md border-t border-white/40 dark:border-gray-800 border-solid">
      <Container className="text-center text-gray-600 dark:text-gray-400 font-medium flex flex-col items-center gap-2">
        <p className="flex items-center justify-center gap-2 tracking-wide">
          Crafted with <FiHeart className="text-red-500 animate-pulse fill-red-500" /> by <span className="text-gray-900 dark:text-white font-bold">Akanksha</span>
        </p>
        <p className="text-sm font-semibold tracking-widest opacity-70">
          © {new Date().getFullYear()} ALL RIGHTS RESERVED.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
