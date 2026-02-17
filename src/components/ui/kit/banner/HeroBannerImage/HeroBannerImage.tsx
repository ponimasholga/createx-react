'use client';

import React from 'react';
import Image from 'next/image';

import { Breadcrumbs } from '@/components/ui/kit/Breadcrumbs/Breadcrumbs';

import { styles } from './HeroBannerImage.styles';


import { HeroBannerImageType } from '@/types/strapi'

export interface HeroBannerImageProps {
  banner: HeroBannerImageType
}

export function HeroBannerImage({
  banner
}: HeroBannerImageProps) {

  console.log('banner', banner)

  const slots = styles();

  return (
    <section className={slots.base()}>
      <div className={slots.wrap()}>
        <div className={slots.body()}>
          <Breadcrumbs />
          <h1 className={slots.title()}>{banner.title}</h1>
          <div className={slots.description()}>{banner.description}</div>
        </div>
      </div>
      {banner.poster?.url && (
        <Image
          src={banner.poster.url}
          alt={banner.title}
          width={1027}
          height={600}
          className={slots.poster()}
        />
      )}
    </section>
  );
}
