import { useState } from 'react';

export const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeArtwork, setActiveArtwork] = useState(null);

  const openModal = (artwork) => {
    setActiveArtwork(artwork);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    // Note: We deliberately do NOT clear activeArtwork immediately 
    // so that Framer Motion has the layout data during the exit animation.
  };

  return { isOpen, activeArtwork, openModal, closeModal };
};
