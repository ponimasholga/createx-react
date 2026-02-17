'use client';

import React from 'react';
import Link from 'next/link';

import { NewsCard } from '@/components/ui/kit/NewsCard/NewsCard';

import { NewsType } from '@/types/strapi';

import { styles } from './News.styles';

import { useTranslations } from 'next-intl';

export interface NewsProps {
  items: NewsType[],
  locale: string;
}

export function News({ items, locale }: NewsProps) {

  const t = useTranslations('main_page');

  const slots = styles();

  return (
    <section className={slots.base()}>
      <div className={slots.wrap()}>
        <h2 className={slots.title()}>{t('news_section.title')}</h2>
        <div className={slots.list()}>
          {items.length > 0 && (
            <>
              <NewsCard locale={locale} item={items[0]} imageClass='h-90' />
              <div className={slots.rightColumn()}>
                {items.slice(1, 3).map((item, index) => (
                  <NewsCard locale={locale} key={index} item={item} imageClass='h-39' descriptionClass='hidden'/>
                ))}
              </div>
            </>
          )}
        </div>
        <div className={slots.info()}>
          <div className={slots.infoText()}>
            {t('news_section.link_title')}
          </div>
          <Link className='link' href={`/${locale}/news/`}>{t('news_section.link_label')}</Link>
        </div>
      </div>
    </section>
  );
}
