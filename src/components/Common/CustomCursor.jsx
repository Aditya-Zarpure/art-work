import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { useCursorState } from '../../hooks/useCursorState';
import { theme } from '../../styles/theme';

const CustomCursor = () => {
  const { cursorVariant } = useCursorState();
  const shouldReduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [isDeviceSupported, setIsDeviceSupported] = useState(true);

  // Initial off-screen values
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Apply spring if motion is allowed, else snap directly
  const springConfig = { stiffness: 300, damping: 30 };
  const smoothX = useSpring(cursorX, shouldReduceMotion ? { stiffness: 1000, damping: 10 } : springConfig);
  const smoothY = useSpring(cursorY, shouldReduceMotion ? { stiffness: 1000, damping: 10 } : springConfig);

  useEffect(() => {
    // Detect if device has a fine pointer (mouse)
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    
    // Disable custom cursor entirely if touch device or fallback is preferred
    if (!hasFinePointer) {
      setIsDeviceSupported(false);
      return;
    }

    setIsDeviceSupported(true);
    
    // Hide native cursor using CSS class instead of inline style
    document.body.classList.add('custom-cursor-active');

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [cursorX, cursorY, isVisible, shouldReduceMotion]);

  if (!isDeviceSupported) return null;

  const variants = {
    default: {
      width: 10,
      height: 10,
      backgroundColor: '#ffffff',
      borderColor: 'rgba(255, 255, 255, 0.3)',
      borderWidth: '1px',
      opacity: isVisible ? 1 : 0,
      x: '-50%',
      y: '-50%'
    },
    hover: {
      width: 44,
      height: 44,
      backgroundColor: 'transparent',
      borderColor: '#ffffff',
      borderWidth: '1px',
      opacity: isVisible ? 1 : 0,
      x: '-50%',
      y: '-50%'
    }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full flex items-center justify-center overflow-hidden mix-blend-difference"
      style={{
        x: shouldReduceMotion ? cursorX : smoothX,
        y: shouldReduceMotion ? cursorY : smoothY,
      }}
      variants={variants}
      animate={cursorVariant}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <motion.span 
        className="font-sans text-[10px] tracking-wide uppercase text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: cursorVariant === 'hover' ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      >
        View
      </motion.span>
    </motion.div>
  );
};

export default CustomCursor;
