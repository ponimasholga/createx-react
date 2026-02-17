'use client';

import React from 'react';
import { styles } from './Quote.styles';
import { QuoteAttributes } from '@/types/strapi'
import Image from 'next/image';


export interface QuoteProps {
  item: QuoteAttributes;
  className?: string;
  variant?: 'small' | 'large';
}

export function Quote({
  item,
  className,
  variant = 'small',
  }: QuoteProps) {
  const slots = styles({variant});

  return (
    <div className={slots.base({ className })}>
      <div className={slots.section()}>
        {variant === 'large' && (
          <Image 
            src='/image/photo.jpg'
            width={525}
            height={20}
            alt='photo'
            className={slots.avatar()}
          />
        )}
        <div className={slots.main()}>

          <div className={slots.textWrap()}>
            <Image 
              src='/icon/braces.svg'
              width={28}
              height={20}
              alt='braces icon'
            />
            <div className={slots.textBody()}>
              <div className={slots.text()}>
                {item.text}
              </div>
              {variant === 'large' && (
                <div className={slots.authorInfo()}>
                  <div className={slots.authorInfoMain()}>
                    <div className={slots.name()}>{item.name}</div>
                    <div className={slots.post()}>{item.post}</div>
                  </div>
                  <Image 
                    src='/icon/signature.svg'
                    width={100}
                    height={68}
                    alt='signature icon'
                    className={slots.signature()}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
