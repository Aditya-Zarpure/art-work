import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { navigation } from '../../data/navigation';
import { about } from '../../data/about';

const Navbar = () => {
  const scrollPosition = useScrollPosition();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isScrolled = scrollPosition > 50;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-cream shadow-soft py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          <a href="/" className="font-display text-2xl tracking-wider text-ink z-50 relative">
            {about.name}
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative font-sans text-xs uppercase tracking-[0.2em] text-charcoal focus-visible:ring-2 focus-visible:ring-sage focus-visible:outline-none rounded-sm px-1 pb-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-charcoal after:transition-transform after:duration-300 after:ease-out hover:after:origin-bottom-left hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden z-50 relative text-ink p-2 focus-visible:ring-2 focus-visible:ring-sage focus-visible:outline-none rounded-sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5 items-end">
              <span className={`block h-[1px] bg-ink transition-all duration-300 ${isMobileMenuOpen ? 'w-6 rotate-45 translate-y-[7px]' : 'w-6'}`}></span>
              <span className={`block h-[1px] bg-ink transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'w-5'}`}></span>
              <span className={`block h-[1px] bg-ink transition-all duration-300 ${isMobileMenuOpen ? 'w-6 -rotate-45 -translate-y-[7px]' : 'w-4'}`}></span>
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-cream/95 backdrop-blur-sm flex flex-col justify-center items-center"
          >
            <nav className="flex flex-col gap-8 text-center">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group relative font-sans text-sm uppercase tracking-[0.25em] text-ink focus-visible:ring-2 focus-visible:ring-sage focus-visible:outline-none rounded-sm px-1 pb-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 after:ease-out hover:after:origin-bottom-left hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
