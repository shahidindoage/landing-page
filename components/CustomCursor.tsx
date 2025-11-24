import React, { useEffect, useState } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('button, a, input, .interactive')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <div className="custom-cursor pointer-events-none fixed inset-0 z-[9999] hidden md:block mix-blend-screen">
      {/* Center Dot (The Bat Source) */}
      <div
        className="absolute bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out shadow-[0_0_10px_rgba(255,255,255,0.8)]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: clicked ? '8px' : '12px',
          height: clicked ? '8px' : '12px',
        }}
      />
      
      {/* The Bat Signal (Expands on Hover) */}
      <div 
         className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-500 ease-out ${
           isHovering ? 'opacity-100 scale-100' : 'opacity-20 scale-50'
         }`}
         style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            width: '160px',
            height: '160px',
         }}
      >
        {/* Yellow Light Beam */}
        <div className={`w-full h-full rounded-full bg-yellow-500/30 blur-xl transition-all duration-300 ${isHovering ? 'bg-yellow-400/50' : ''}`}></div>
        
        {/* Bat Logo Silhouette */}
        <div className="absolute text-black w-20 h-20 animate-pulse-slow">
             <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full drop-shadow-lg">
                <path d="M12 .5C12 .5 9 3 4 3C4 3 5 7 5 10C5 10 2 12 2 14C2 14 4 14 5 13C5 13 6 15 8 16C8 16 8 19 7 22C7 22 11 19 12 18C13 19 17 22 17 22C16 19 16 16 18 16C20 15 21 13 21 13C22 14 24 14 24 14C24 12 21 10 21 10C21 7 22 3 22 3C17 3 14 .5 14 .5L12 .5Z" />
             </svg>
        </div>
      </div>
    </div>
  );
};

export default CustomCursor;