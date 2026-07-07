import React from 'react';
import { motion } from 'framer-motion';
import { about } from '../../data/about';

const About = () => {
  const scrollVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="py-section-md lg:py-section-lg bg-cream px-6 lg:px-12 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* Image Column - Left */}
          <motion.div 
            className="lg:col-span-5"
            variants={scrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Placeholder Image Block */}
            <div className="w-full aspect-[4/5] bg-sage rounded-3xl shadow-medium relative overflow-hidden">
              {about.profileImage && (
                <img 
                  src={about.profileImage} 
                  alt={about.name} 
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </motion.div>

          {/* Text Column - Right */}
          <motion.div 
            className="lg:col-span-7 flex flex-col gap-8 lg:gap-12"
            variants={scrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div>
              <h2 className="font-display text-4xl md:text-5xl text-ink mb-6">About the Artist</h2>
              <div className="w-12 h-[1px] bg-charcoal/30 mb-8"></div>
              
              <div className="font-sans text-charcoal text-base md:text-lg leading-loose max-w-xl flex flex-col gap-6">
                <p>{about.bio}</p>
                <div className="pl-6 border-l-2 border-blush py-2">
                  <p className="italic font-display text-2xl text-ink leading-relaxed">
                    "{about.philosophy}"
                  </p>
                </div>
              </div>
            </div>

            {/* Achievements List */}
            {about.achievements && about.achievements.length > 0 && (
              <div className="max-w-xl pt-6 border-t border-charcoal/10">
                <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-ink mb-4">Selected Achievements</h3>
                <ul className="flex flex-col gap-3">
                  {about.achievements.map((item, index) => (
                    <li key={index} className="font-sans text-sm text-charcoal flex gap-4">
                      <span className="text-sage mt-1">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
