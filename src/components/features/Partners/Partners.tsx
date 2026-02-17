'use client';

import React from 'react';

import { PartnersAttributes } from '@/types/strapi';

import { useTranslations } from 'next-intl';

import { styles } from './Partners.styles';

import Image from 'next/image';

export interface PartnersProps {
  items: PartnersAttributes[]
}

export function Partners({
    items
  }: PartnersProps) {

  const slots = styles();
  const t = useTranslations();
  return (
    <section className={slots.base()}>
      <h2 className={slots.heading()}>{t('partners.our_partners')}</h2>
      <div className={slots.description()}>{t('partners.partners_description')}</div>
        <div className={slots.list()}>
          {items.map((item, index) => (
            <div  className={slots.logoWrap()} key={index}>
            <Image
              key={index}
              src={item.logo.url}
              width={120}
              height={64}
              alt={item.name}
              className={slots.logo()}
            />
            </div>
          ))}
      </div>
    </section>
  );
}
