'use client';

import React from 'react';
import { styles } from './OurCoreValues.styles';
import { OurCoreValuesItem } from './OurCoreValuesItem/OurCoreValuesItem';

import { useTranslations } from 'next-intl';

import { CoreValueType } from '@/types/strapi';

export interface OurCoreValuesProps {
  items: CoreValueType[];
  variant?: 'light' | 'dark';
}

export function OurCoreValues({
    items,
    variant = 'light'
  }: OurCoreValuesProps) {

  const slots = styles({variant});
  const t = useTranslations("our_core");
 
  if (!items || items.length === 0) return <p>Нет данных</p>;
  return (
    
    <section className={slots.base()}>
      <div className={slots.wrap()}>
        <h2 className={slots.title()}>{t('title')}</h2>
        <div className={slots.description()}>{t('description')}</div>
          <div className={slots.list()}>
            {items.map((item, index) => (
              <OurCoreValuesItem
                key={index}
                item={item}
                variant={variant}
              />
            ))}
        </div>
      </div>
    </section>
  );
}
