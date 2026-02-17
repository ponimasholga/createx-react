'use client';

import React from 'react';
import { styles } from './How.styles';
import { HowAttributes } from '@/types/strapi'

import { useTranslations } from 'next-intl';

export interface HowProps {
  items: HowAttributes[]
}

export function How({
  items
  }: HowProps) {
  const slots = styles();
  const t = useTranslations('how_section');
  return (
    
    <section className={slots.base()}>
      <div className={slots.wrap()}>
        <h2 className={slots.title()}>{t('title')}</h2>
          <div className={slots.list()}>
            {items.map((item, index) => (
              <div className={slots.item()} key={index}>
                <div className={slots.itemNumber()}>
                  0{index + 1}
                </div>
                <div className={slots.itemTitle()}>
                  {item.title}
                </div>
                <div className={slots.itemText()}>
                  {item.description}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
