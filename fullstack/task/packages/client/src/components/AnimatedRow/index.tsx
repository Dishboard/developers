import React, { useState } from 'react';

interface AnimatedRowProps {
  children: React.ReactNode;
  isEven: boolean;
  onClick: () => void;
}

export const AnimatedRow: React.FC<AnimatedRowProps> = ({ children, isEven, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <tr
      className={`
        ${isEven ? 'bg-white' : 'bg-gray-50'}
        hover:bg-blue-50
        hover:shadow-md
        transform
        transition-all
        duration-300
        ease-in-out
        ${isHovered ? 'scale-[1.01] z-10 shadow-md' : 'scale-100 z-0'}
        relative
        cursor-pointer
      `}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </tr>
  );
}; 