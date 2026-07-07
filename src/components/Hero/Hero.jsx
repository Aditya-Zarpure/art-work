import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { about } from '../../data/about';
import heroBg from '../../assets/images/hero/hero_bg.png';

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: shouldReduceMotion ? 0 : 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 lg:px-12 overflow-hidden bg-cream scroll-mt-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="" 
          className="w-full h-full object-cover opacity-60" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/40 via-transparent to-cream"></div>
      </div>

      <motion.div 
        className="max-w-4xl mx-auto text-center z-10 px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
          className="font-display text-5xl md:text-7xl lg:text-8xl text-ink mb-6 tracking-tight leading-tight"
          variants={itemVariants}
        >
          {about.name}
        </motion.h1>
        
        <motion.p 
          className="font-sans text-lg md:text-xl text-charcoal max-w-2xl mx-auto leading-relaxed font-light"
          variants={itemVariants}
        >
          {about.philosophy}
        </motion.p>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: shouldReduceMotion ? 0 : 1.5, duration: 1 }}
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-charcoal">Scroll</span>
        {!shouldReduceMotion && (
          <motion.div 
            className="w-[1px] h-12 bg-charcoal/30 origin-top"
            animate={{ scaleY: [0, 1, 0], translateY: [0, 0, 24] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </motion.div>
    </section>
  );
};

export default Hero;
