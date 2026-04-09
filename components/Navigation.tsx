import React from 'react';
import { NavItem } from '../types';

interface NavigationProps {
  items: NavItem[];
  activeId: string;
}

export const Navigation: React.FC<NavigationProps> = ({ items, activeId }) => {
  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50 hidden md:flex flex-col gap-4">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => handleClick(item.id)}
          className="group relative flex items-center justify-end"
          aria-label={`Scroll to ${item.label}`}
        >
          {/* Tooltip */}
          <span 
            className={`absolute right-8 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none ${
              activeId === item.id ? 'opacity-100 font-bold' : ''
            }`}
          >
            {item.label}
          </span>
          
          {/* Dot */}
          <div
            className={`w-3 h-3 rounded-full transition-all duration-300 border border-slate-500 ${
              activeId === item.id 
                ? 'bg-blue-500 scale-125 border-blue-500' 
                : 'bg-slate-700 hover:bg-slate-500'
            }`}
          />
        </button>
      ))}
    </nav>
  );
};