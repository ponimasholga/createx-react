'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { Menu } from '@/components/ui/app/Menu/Menu';

import { useMenu } from '@/contexts/MenuContext';

import { useTranslations } from 'next-intl';

import { styles } from './SideMenu.styles';


const links = [
  {
    label: 'About Us',
    name: 'about',
    url: '/about'
  },
  {
    label: 'Services',
    name: 'services',
    url: '/services'
  },
  {
    label: 'Work',
    name: 'projects',
    url: '/projects'
  },
  {
    label: 'News',
    name: 'news',
    url: '/news'
  },
  {
    label: 'Contacts',
    name: 'contacts',
    url: '/contacts'
  }
];

type Contacts = {
  phone: string;
  email: string;
}

export interface SideMenuProps {
  className?: string;
  contacts: Contacts;
  locale: string;
}

export function SideMenu({ className, contacts, locale }: SideMenuProps) {
  const { isMenuOpen, closeMenu } = useMenu();

  const slots = styles({isMenuOpen});

  const t = useTranslations('menu');
  const contactText = useTranslations('header');

  const handleLinkClick = () => {
    closeMenu();
  };

  return (
    <>
      <div 
        className={slots.overlay()}
        onClick={closeMenu}
        aria-hidden={!isMenuOpen}
      />

      <aside
        id="side-menu"
        className={slots.base()}
        aria-hidden={!isMenuOpen}
        aria-label="Main menu"
      >
        <button 
            className={slots.closeButton()}
            onClick={closeMenu}
            aria-label="Close menu"
            type="button"
          >
          <span className={slots.closeIcon()}>×</span>
        </button>
        
        <div className={slots.content()}>
          <Link href={`/${locale}/catalog`} className={slots.catalog()}>
            {t('catalog')}
          </Link>
          <Menu
            links={links}
            onLinkClick={handleLinkClick}
            direction="vertical"
          />

          <div className={slots.contact()}>
            <div className={slots.contactItem()}>
              <Image
                src='/icon/iPhone.svg'
                width={40}
                height={40}
                alt='logo'
              />
              <div className={slots.contactBody()}>
                <div className={slots.contactName()}>
                  {contactText('talk_to_us')}
                </div>
                <Link href={`tel:${contacts.phone}`}>
                  {contacts.phone}
                </Link>
              </div>
            </div>
            <div className={slots.contactItem()}>
              <Image
                src='/icon/Chat.svg'
                width={40}
                height={40}
                alt='Chat'
              />
              <div className={slots.contactBody()}>
                <div className={slots.contactName()}>
                  {contactText('call_us')}
                </div>
                <Link href={`mailto:${contacts.email}`}>
                  {contacts.email}
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        <div className={slots.footer()}>
          <p className={slots.footerText()}>© {new Date().getFullYear()} All rights reserved</p>
        </div>
      </aside>
    </>
  );
}