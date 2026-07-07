import React from 'react';
import { socials } from '../../data/socials';

const Footer = () => {
  return (
    <footer id="contact" className="py-section-sm md:py-section-md bg-sage/20 border-t border-charcoal/10 px-6 lg:px-12 scroll-mt-24">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-6">
        
        <h2 className="font-display text-2xl text-ink">Eleanor Vance</h2>
        
        <div className="flex gap-6">
          {socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal hover:text-ink hover:scale-110 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-sage focus-visible:outline-none rounded-full p-1"
              aria-label={social.platform}
            >
              <span className="font-sans text-xs uppercase tracking-widest">{social.platform}</span>
            </a>
          ))}
        </div>

        <p className="font-sans text-xs text-charcoal/60 mt-4">
          &copy; {new Date().getFullYear()} Eleanor Vance. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
