import React from 'react';
import { ChevronLeft, ChevronRight, Maximize } from 'lucide-react';

const Navbar = ({ currentSlide, totalSlides, nextSlide, prevSlide }) => {
  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg z-50 flex items-center gap-6 border border-gray-100">
      <button 
        onClick={prevSlide}
        disabled={currentSlide === 0}
        className={`p-2 rounded-full transition-colors ${currentSlide === 0 ? 'text-gray-300' : 'text-primary hover:bg-primary/10'}`}
      >
        <ChevronLeft size={24} />
      </button>
      
      <div className="text-sm font-medium text-gray-500 font-poppins min-w-[3rem] text-center">
        {currentSlide + 1} / {totalSlides}
      </div>

      <button 
        onClick={nextSlide}
        disabled={currentSlide === totalSlides - 1}
        className={`p-2 rounded-full transition-colors ${currentSlide === totalSlides - 1 ? 'text-gray-300' : 'text-primary hover:bg-primary/10'}`}
      >
        <ChevronRight size={24} />
      </button>

      <div className="w-px h-6 bg-gray-200"></div>

      <button 
        onClick={toggleFullScreen}
        className="p-2 text-gray-500 hover:text-primary hover:bg-primary/10 rounded-full transition-colors"
        title="Toggle Fullscreen"
      >
        <Maximize size={20} />
      </button>
    </div>
  );
};

export default Navbar;
