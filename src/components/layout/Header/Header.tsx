'use client';

import React, { useState, useEffect } from 'react';

import { usePathname } from 'next/navigation';

import Image from 'next/image';
import Link from 'next/link';

import { HeaderSearch } from '@/components/features/form/FeedbackForm/HeaderSearch/HeaderSearch';
import { UserDropdown } from '@/components/ui/app/UserDropdown/UserDropdown';
import { LanguageSwitcher } from '@/components/ui/kit/LanguageSwitcher/LanguageSwitcher';
import { FavoritesIcon } from '@/components/ui/kit/FavoritesIcon/FavoritesIcon';
import { CartIcon } from '@/components/ui/kit/CartIcon/CartIcon';
import { HamburgerMenu } from '@/components/ui/kit/HamburgerMenu/HamburgerMenu';
import { SideMenu } from '@/components/ui/kit/SideMenu/SideMenu';
import { CitySelector } from '@/components/ui/kit/CitySelector/CitySelector';

import { useFavorites } from '@/contexts/FavoritesContext';

import { useTranslations } from 'next-intl';

import { styles } from './Header.styles';
import { ThemeProvider } from 'storybook/internal/theming';
import { ThemeToggle } from '@/components/ui/kit/ThemeToggle/ThemeToggle';
//import { ComparisonCounter } from '@/components/ui/kit/ComparisonCounter/ComparisonCounter';

type Contacts = {
  phone: string;
  email: string;
}

interface HeaderProps {
  contacts: Contacts;
  locale: string;
}

export function Header({ contacts, locale }: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const { favoritesCount, isLoading } = useFavorites();
  
  
  
  

  const t = useTranslations();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setIsSearchOpen(false);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getBackground = () => {
    if (isHomePage) return 'white'; 
    if (isScrolled) return 'white';
    return 'transparent';
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  }

  const slots = styles();

  return (
    <>
      <SideMenu locale={locale} contacts={contacts}/>
      <header className={slots.base()}>
        <div className={slots.wrap({ bg: getBackground() })}>
          <div className={slots.main()}>
            <div className={slots.mainLeft()}>
              <Link href="/" className={slots.logo()}>
                <Image
                  src='/icon/logo.svg'
                  width={130}
                  height={22}
                  alt='logo'
                />  
              </Link>
              <HamburgerMenu />
            </div>
            
            <div className={slots.mainRight()}>
              <button 
                aria-label="Open search" 
                className={slots.iconSearchBlock()} 
                onClick={toggleSearch}
                type="button"
              >
                <Image 
                  src='/icon/search.svg'
                  width={28}
                  height={20}
                  alt='search icon'
                />
              </button>

              
              
              <UserDropdown />
              
              
              <CitySelector />
              {/*<ComparisonCounter />*/}
              <FavoritesIcon count={favoritesCount}/>
              <CartIcon />
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </div>
        <HeaderSearch 
          isOpen={isSearchOpen}
        /> 
      </header>
    </>
  );
}