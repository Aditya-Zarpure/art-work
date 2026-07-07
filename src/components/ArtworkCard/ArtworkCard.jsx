import React from 'react';
import { motion } from 'framer-motion';
import { theme } from '../../styles/theme';
import { useCursorState } from '../../hooks/useCursorState';

const ArtworkCard = ({ artwork, className = "", onClick }) => {
  const { setCursorVariant } = useCursorState();
  // Use alternate colors for placeholders based on ID
  const isAltPlaceholder = artwork.id % 2 === 0;
  const placeholderBg = isAltPlaceholder ? 'bg-lavender' : 'bg-sage';

  return (
    <motion.div
      onClick={onClick}
      onMouseEnter={() => setCursorVariant?.('hover')}
      onMouseLeave={() => setCursorVariant?.('default')}
      tabIndex={0}
      onKeyDown={(e) => { if(e.key === 'Enter') onClick(); }}
      className={`relative rounded-2xl overflow-hidden bg-cream cursor-pointer group w-full h-full focus-visible:ring-4 focus-visible:ring-blush focus-visible:outline-none ${className}`}
      whileHover="hover"
      initial="rest"
      variants={{
        rest: { 
          scale: 1, 
          y: 0, 
          boxShadow: theme.shadows.soft,
          zIndex: 1
        },
        hover: { 
          scale: 1.04, 
          y: -6, 
          boxShadow: theme.shadows.elevated,
          zIndex: 10,
          transition: { duration: 0.4, ease: "easeOut" }
        }
      }}
    >
      {/* Image Container with Inner Zoom */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {artwork.image ? (
          <motion.img 
            layoutId={`artwork-${artwork.id}`}
            src={artwork.image} 
            alt={artwork.title}
            loading="lazy"
            className="w-full h-full object-cover"
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.08, transition: { duration: 0.4, ease: "easeOut" } }
            }}
          />
        ) : (
          <motion.div 
            layoutId={`artwork-${artwork.id}`}
            className={`w-full h-full ${placeholderBg}`}
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.08, transition: { duration: 0.4, ease: "easeOut" } }
            }}
          />
        )}
      </div>

      {/* Overlay Text */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out z-20 flex flex-col justify-end p-6 md:p-8">
        <span className="block font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] text-cream mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
          {artwork.category}
        </span>
        <h3 className="font-display text-2xl md:text-3xl text-cream translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75 ease-out">
          {artwork.title}
        </h3>
      </div>
    </motion.div>
  );
};

export default ArtworkCard;
