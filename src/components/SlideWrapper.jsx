import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Slide from './Slide';
import Navbar from './Navbar';
import ProgressBar from './ProgressBar';

const SlideWrapper = ({ children }) => {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(0);

  // Convert children to an array so we can index them
  const slides = React.Children.toArray(children);
  const totalSlides = slides.length;

  const paginate = useCallback((newDirection) => {
    const newPage = page + newDirection;
    if (newPage >= 0 && newPage < totalSlides) {
      setPage(newPage);
      setDirection(newDirection);
    }
  }, [page, totalSlides]);

  const nextSlide = () => paginate(1);
  const prevSlide = () => paginate(-1);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    let isThrottled = false;
    let throttleTimeout;

    const handleWheel = (e) => {
      if (isThrottled) return;
      
      if (e.deltaY > 30) {
        nextSlide();
        isThrottled = true;
      } else if (e.deltaY < -30) {
        prevSlide();
        isThrottled = true;
      }

      if (isThrottled) {
        throttleTimeout = setTimeout(() => {
          isThrottled = false;
        }, 800); // Wait 800ms before allowing next scroll
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: false });
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
      clearTimeout(throttleTimeout);
    };
  }, [nextSlide, prevSlide]);

  if (totalSlides === 0) return null;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-white font-poppins text-gray-900 selection:bg-accent selection:text-white">
      <ProgressBar currentSlide={page} totalSlides={totalSlides} />
      
      <AnimatePresence initial={false} custom={direction}>
        <Slide key={page} direction={direction}>
          {slides[page]}
        </Slide>
      </AnimatePresence>

      <Navbar 
        currentSlide={page} 
        totalSlides={totalSlides} 
        nextSlide={nextSlide} 
        prevSlide={prevSlide} 
      />
    </div>
  );
};

export default SlideWrapper;
