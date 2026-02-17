'use client';

import React from 'react';
import { styles } from './HeroBannerNews.styles';
import { Breadcrumbs } from '@/components/ui/kit/Breadcrumbs/Breadcrumbs';
import { NewsCategory } from '@/types/strapi'

import Image from 'next/image';

export type Banner = {
  heading: string;
  news_category: NewsCategory | null;
  commentsCount: number;
  date: string;
}
// <Breadcrumbs />
export interface HeroBannerNewsProps {
  banner: Banner;
}

export function HeroBannerNews({
  banner
  }: HeroBannerNewsProps) {

  const slots = styles();

  const date = new Date(banner.date);
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  const formattedDate = date.toLocaleDateString('en-US', options);

  return (
    <section className={slots.base()}>
      <div className={slots.wrap()}>
        
        <h1 className={slots.heading()}>{banner.heading}</h1>

        <div className={slots.info()}>
          {banner.news_category ? (
            <div className={slots.infoItem()}>
              <span className={slots.category()}>{banner.news_category.title}</span>
            </div>
          ) : (
            <div className={slots.infoItem()}>
              <span className={slots.category()}>No category</span>
            </div>
          )}
          <div className={slots.infoItem()}>
            <Image 
              src='/icon/clock.svg'
              width={16}
              height={16}
              alt='clock'
            />
            <span>{formattedDate}</span>
          </div>
          {banner.commentsCount > 0 ? (
            <div className={slots.infoItem()}>
              <span>{banner.commentsCount} comments</span>
            </div>
          ) : (
            <div className={slots.infoItem()}>
              <span>No comments</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
