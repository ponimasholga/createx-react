'use client';

import React from 'react';
import Image from 'next/image';
import { FooterMenu } from '@/components/layout/FooterMenu/FooterMenu';
import { SubscribeForm } from '@/components/features/SubscribeForm/SubscribeForm';
import { styles } from './Footer.styles';

import { useTranslations } from 'next-intl';
 // <Menu links={links}/>
//
export interface FooterProps {
  phone: string;
  email: string;
  address: string;
  description: string
}

const menu = [
  {
    id: 11,
    key: "company",
    items: [
      {
        id: 1,
        key: "about",
        url: "/about"
      },
      {
        id: 2,
        key: "careers", 
        url: "/careers"
      },
      {
        id: 3,
        key: "contacts",
        url: "/contacts"
      }
    ]
  },
  { 
    id: 12,
    key: "experience",
    items: [
      {
        id: 4,
        key: "services",
        url: "/services"
      },
      {
        id: 5,
        key: "projects",
        url: "/projects"
      },
      {
        id: 6,
        key: "news",
        url: "/news"
      }
    ]
  }
]

export function Footer({  
  phone,
  email, 
  address,
  description,
}: FooterProps) {

  const slots = styles();
  const t = useTranslations('common');

  return (
    <footer className={slots.base()}>
      <div className={slots.wrap()}>
        <div className={slots.top()}>
          <div className={slots.topLeft()}>
            <Image
              src='/icon/logo-white.svg'
              width={142}
              height={24}
              alt='logo'
            />
            <div className={slots.description()}>
              {description}
            </div>
          </div>
          <div className={slots.subscribe()}>
            <SubscribeForm />
          </div>
        </div>

        <div className={slots.body()}>
          <div className={slots.contacts()}>
            <div className={slots.contactsTitle()}>
              HEAD OFFICE
            </div>
            <div className={slots.contactsList()}>
              <div className={slots.contactsItem()}>
                <span className={slots.contactsItemTitle()}>{t('phone')}:</span>
                <span className={slots.contactsItemValue()}>{phone}</span>
              </div>
              <div className={slots.contactsItem()}>
                <span className={slots.contactsItemTitle()}>{t('email')}: </span>
                <span className={slots.contactsItemValue()}>{email}</span>
              </div>
              <div className={slots.contactsItem()}>
                <span className={slots.contactsItemTitle()}>{t('address')}: </span>
                <span className={slots.contactsItemValue()}>{address}</span>
              </div>
            </div>
          </div>

          <FooterMenu menu={menu}/>
        </div>
        
        <div className={slots.copyright()}>
          {t('copyright')}
        </div>
      </div>
    </footer>
  );
}
