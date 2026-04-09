import React from 'react';

export interface NavItem {
  id: string;
  label: string;
}

export interface SectionProps {
  id: string;
  className?: string;
  children: React.ReactNode;
}

// Augmenting window for AOS since we are loading it via CDN
declare global {
  interface Window {
    AOS: {
      init: (options?: any) => void;
      refresh: () => void;
    };
  }
}