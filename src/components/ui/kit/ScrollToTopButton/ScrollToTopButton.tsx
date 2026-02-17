'use client';

import React, { useEffect, useState } from 'react';
import { styles } from './ScrollToTopButton.styles';

export interface ScrollToTopButtonProps {
  className?: string;
}

export function ScrollToTopButton({
    className
  }: ScrollToTopButtonProps) {

  const [isVisible, setInvisible] = useState(false)

  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setInvisible(true)
    } else {
      setInvisible(false)
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // Для плавной прокрутки
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, []);


  const slots = styles({});
  return (
    isVisible && (
      <div 
        className={slots.base({className})}
        onClick={scrollToTop}
        >
        <span  className={slots.text()}>GO TO TOP</span>
        <div className={slots.icon()}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path   d="M4.29289 15.7071C3.90237 15.3166 3.90237 14.6834 4.29289 14.2929L11.2929 7.29289C11.6834 6.90237 12.3166 6.90237 12.7071 7.29289L19.7071 14.2929C20.0976 14.6834 20.0976 15.3166 19.7071 15.7071C19.3166 16.0976 18.6834 16.0976 18.2929 15.7071L12 9.41421L5.70711 15.7071C5.31658 16.0976 4.68342 16.0976 4.29289 15.7071Z" fill="white"/>
          </svg>
        </div>
      </div>
    )
  );
}
