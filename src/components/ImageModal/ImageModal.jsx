import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const ImageModal = ({ isOpen, artwork, onClose }) => {
  // Handle body overflow and escape key
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen || !artwork) return null;

  const isAltPlaceholder = artwork.id % 2 === 0;
  const placeholderBg = isAltPlaceholder ? 'bg-lavender' : 'bg-sage';

  return (
    <motion.div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-ink/80 backdrop-blur-md cursor-pointer"
        onClick={onClose}
      />
      
      {/* Close Button */}
      <button 
        autoFocus
        onClick={onClose}
        className="absolute top-6 right-6 md:top-10 md:right-10 z-[110] text-cream hover:text-white transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-cream focus-visible:outline-none rounded-full p-2"
        aria-label="Close modal"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>

      {/* Modal Content */}
      <div className="relative z-[105] max-w-5xl w-full max-h-[90vh] overflow-y-auto flex flex-col items-center pointer-events-none hide-scrollbar">
        
        {/* The Image (Shared Layout) */}
        <div className="w-full flex justify-center pointer-events-auto flex-shrink-0 mt-auto">
          {artwork.image ? (
            <motion.img 
              layoutId={`artwork-${artwork.id}`}
              src={artwork.image}
              alt={artwork.title}
              className="max-w-full max-h-[60vh] md:max-h-[70vh] rounded-xl object-contain shadow-elevated"
            />
          ) : (
            <motion.div 
              layoutId={`artwork-${artwork.id}`}
              className={`w-[90vw] md:w-auto md:min-w-[600px] aspect-[4/3] max-h-[60vh] md:max-h-[70vh] rounded-xl shadow-elevated ${placeholderBg}`}
            />
          )}
        </div>

        {/* Text Below */}
        <motion.div 
          className="mt-6 md:mt-8 text-center pointer-events-auto"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          transition={{ delay: 0.15, duration: 0.4, ease: "easeOut" }}
        >
          <span className="block font-sans text-xs uppercase tracking-[0.2em] text-cream/70 mb-2 md:mb-3">
            {artwork.category}
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-cream mb-4">
            {artwork.title}
          </h2>
          <p className="font-sans text-sm md:text-base text-cream/90 max-w-2xl mx-auto leading-relaxed">
            {artwork.description}
          </p>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default ImageModal;
