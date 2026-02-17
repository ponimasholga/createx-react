'use client';

import React, { useState } from 'react';
import { styles } from './ServiceItem.styles';
import Image from 'next/image';
import { ServicePreviewAttributes } from '@/types/strapi';
import Link from 'next/link';

interface ServiceItemProps {
  item: ServicePreviewAttributes;
  locale: string;
}

export function ServiceItem({ item, locale }: ServiceItemProps) {
  const slots = styles();

  const [flipped, setFlipped] = useState(false);
  
  return (
    <div className={slots.base()}>
 
      <Link href={`${locale}/services/${item.slug}`}
        className={slots.card()} 
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        >
          <div className={`${slots.cardCon()} ${flipped ? 'rotate-y-180' : ''}`} dir="ltr" style={{ transformStyle: 'preserve-3d' }}>
            <div className={slots.front()}>
              <Image 
                src={item.icon.url}
                width={48}
                height={48}
                alt={item.title}
                className={slots.icon()}
              />
              <div className={slots.title()}>{item.title}</div>
            </div>
            <div className={slots.back()}>
              <Image 
                src={item.poster.url}
                width={285}
                height={285}
                alt={item.title}
                className={slots.poster()}
              />
              <Image
                src={item.icon_white.url}
                width={48}
                height={48}
                alt={item.title}
                className={slots.icon()}
              />
              <div className={slots.title()}>{item.title}</div>
            </div>
          </div>
      </Link>
    </div>
  );
}
