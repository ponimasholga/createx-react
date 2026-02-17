'use client';

import React from 'react';
import { styles } from './NewsCard.styles';
import Link from 'next/link';
import Image from 'next/image';
import { NewsType } from '@/types/strapi'
import { useTranslations } from 'next-intl';

export interface NewsCardProps {
  item: NewsType;
  locale: string;
  className?: string;
  imageClass?: string;
  descriptionClass?: string;
}

export function NewsCard({
    item,
    className,
    locale,
    imageClass,
    descriptionClass
  }: NewsCardProps) {

  const t = useTranslations('news');  
  const slots = styles();

  return (
    <Link 
      className={slots.base({className})}
      href={`/${locale}/news/${item.slug}`}
    >
      <div className={slots.wrap()}>
        <div className={slots.imageWrap({ className: imageClass })}>
          <Image 
            src='/image/news/new.jpg'
            width={600}
            height={306}
            alt={item.title}
            className={slots.image()}
          />
        </div>
        <div className={slots.body()}>
          <div className={slots.title()}>
            {item.title}
          </div>
          <div className={slots.info()}>
            {item.news_category ? (
              <span className={slots.infoItem()}>{item.news_category.title}</span>
            ) : (
              <span className={slots.infoItem()}>{t('no_category')}</span>
            )}
            <span className={slots.infoItem()}>{item.publishDate}</span>
          </div>
          <div className={slots.description({ className: descriptionClass })}>
            {item.text}
          </div>
        </div>
      </div>
      
    </Link>
  );
}
