'use client';

import React, { useState, useEffect } from 'react';
import { Menu, LinkItem } from '@/components/ui/app/Menu/Menu';
import { usePathname } from 'next/navigation';
import { styles } from './Header.styles';

export interface HeaderProps {
  links: LinkItem[];
}

export function Header({ links }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const getHeaderState = () => {
    if (isHomePage) return 'home'; 
    if (isScrolled) return 'scrolled';
    return 'default';
  };

  const slots = styles({
    state: getHeaderState()
  });

  return (
    <header className={slots.base()}>
      <div className={slots.wrap()}>
        <Menu links={links}/>
      </div>
    </header>
  );
}