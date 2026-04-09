import React from 'react';
import { SectionProps } from '../types';

export const SlideSection: React.FC<SectionProps> = ({ id, className = '', children }) => {
  return (
    <section
      id={id}
      className={`h-screen w-full snap-start flex flex-col justify-center items-center relative overflow-hidden px-4 sm:px-8 md:px-16 py-12 ${className}`}
    >
      <div className="max-w-7xl w-full mx-auto relative z-10">
        {children}
      </div>
      
      {/* Background Decorative Elements (Subtle) */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 rounded-full blur-[100px]"></div>
      </div>
    </section>
  );
};