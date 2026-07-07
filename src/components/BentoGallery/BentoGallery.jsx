import React from 'react';
import { AnimatePresence } from 'framer-motion';
import ArtworkCard from '../ArtworkCard/ArtworkCard';
import ImageModal from '../ImageModal/ImageModal';
import { artworks } from '../../data/artworks';
import { useModal } from '../../hooks/useModal';

const BentoGallery = () => {
  const { isOpen, activeArtwork, openModal, closeModal } = useModal();

  return (
    <section id="gallery" className="py-section-md lg:py-section-lg px-6 lg:px-12 bg-cream scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl text-ink mb-12 text-center">Selected Works</h2>
        
        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[300px] md:auto-rows-[350px] gap-6 md:gap-8 grid-flow-row-dense">
          {artworks.map((artwork) => {
            let spanClasses = "";
            switch(artwork.size) {
              case 'large': spanClasses = "md:col-span-2 md:row-span-2 lg:col-span-2 lg:row-span-2"; break;
              case 'wide': spanClasses = "md:col-span-2 md:row-span-1 lg:col-span-2 lg:row-span-1"; break;
              case 'tall': spanClasses = "md:col-span-1 md:row-span-2 lg:col-span-1 lg:row-span-2"; break;
              case 'small': default: spanClasses = "md:col-span-1 md:row-span-1 lg:col-span-1 lg:row-span-1"; break;
            }

            return (
              <div key={artwork.id} className={`${spanClasses}`}>
                <ArtworkCard artwork={artwork} onClick={() => openModal(artwork)} />
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <ImageModal 
            isOpen={isOpen} 
            artwork={activeArtwork} 
            onClose={closeModal} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default BentoGallery;
