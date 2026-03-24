import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiExternalLink } from 'react-icons/fi';
import Container from './Container';

const certsData = [
  {
    name: "Certificate of Completion – MongoDB",
    issuer: "MongoDB",
    date: "June 2025",
    link: "https://drive.google.com/file/d/1eoY5nsE0M_Vg008xn34t48pUV2c3Uy44/view?usp=sharing"
  },
  {
    name: "Cloud Computing",
    issuer: "NPTEL",
    date: "May 2025",
    link: "https://drive.google.com/file/d/1lLD-NIq-dWJ_LbVj8ETvDxHJd4vw-SyQ/view"
  },
  {
    name: "Fundamental of Network Communication",
    issuer: "Coursera",
    date: "September 2024",
    link: "#"
  },
  {
    name: "Code-A-Haunt 24hr Hackathon",
    issuer: "Hackathon Event",
    date: "March 2024",
    link: "#"
  },
  {
    name: "Python Industrial Training",
    issuer: "Code Sprint",
    date: "March 2024",
    link: "https://drive.google.com/file/d/1fx_2gLYi4pLNECcu53bF5YTn3eBbR6NE/view?usp=sharing"
  },
  {
    name: "The Complete Leadership Mastery Course",
    issuer: "Udemy",
    date: "October 2023",
    link: "#"
  }
];

const Certifications = () => {
  // To create a seamless infinite loop with translateX(-50%), 
  // we repeat the list exactly once (total 2 sets).
  const extendedCerts = [...certsData, ...certsData];

  return (
    <section id="certifications" className="py-16 md:py-20 relative overflow-hidden">
      <Container>
        <div className="flex flex-col items-center mb-16 text-center">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
           >
             <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">Certifications</h2>
             <div className="w-24 h-1.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mx-auto"></div>
             <p className="mt-6 text-gray-600 dark:text-gray-400 text-lg max-w-2xl leading-relaxed">
               Continuous learning is key to staying ahead. Here are some of my professional accomplishments.
             </p>
           </motion.div>
        </div>

        {/* Carousel Wrapper with Seamless Gradient Fades */}
        <div className="relative w-full overflow-hidden">
          {/* Edge Fades for Seamless Scroll Impression */}
          <div className="absolute left-0 top-0 z-20 h-full w-24 bg-gradient-to-r from-[#f4f7fb] dark:from-[#13141c] to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 z-20 h-full w-24 bg-gradient-to-l from-[#f4f7fb] dark:from-[#13141c] to-transparent pointer-events-none"></div>

          {/* Scrolling Row */}
          <div className="flex gap-6 animate-scroll py-4 w-max group hover:pause-animation">
            {extendedCerts.map((cert, idx) => (
              <div 
                key={idx}
                className="clay-card p-6 flex flex-col items-center text-center border border-white/40 dark:border-gray-700/40 relative w-[280px] md:w-[320px] shrink-0 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="absolute top-4 right-4 opacity-50 text-gray-400 dark:text-gray-500 group-hover:text-primary transition-colors">
                   <FiAward size={24} />
                </div>
                
                <div className="clay-card-sm p-4 text-primary mb-6 mt-4 inline-block border border-white/40 dark:border-gray-700/40 bg-white/50 dark:bg-gray-800/50 group-hover:bg-white dark:group-hover:bg-gray-800 transition-colors">
                   <span className="text-4xl">🎓</span>
                </div>
                
                <h3 className="text-lg font-bold tracking-wide text-gray-900 dark:text-white mb-2 leading-tight h-14 flex items-center justify-center">
                   {cert.name}
                </h3>
                <p className="text-primary font-semibold mb-1">{cert.issuer}</p>
                <p className="text-sm font-medium text-gray-500 tracking-wider uppercase mb-6">{cert.date}</p>
                
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="clay-btn text-sm w-full py-2.5 flex justify-center mt-auto border border-white/40 dark:border-gray-700/40 hover:border-primary/50"
                  onClick={(e) => { if(cert.link === "#") e.preventDefault(); }}
                >
                  View Certificate <FiExternalLink className="ml-1" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Certifications;
