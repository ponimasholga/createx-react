'use client';

import React from 'react';
import { styles } from './Advantages.styles';
import Image from 'next/image';
import { AdvantageType } from '@/types/strapi'


export interface AdvantagesProps {
  items: AdvantageType[];
  className?: string;
}

export function Advantages({
  items,
  className,
  }: AdvantagesProps) {

  const slots = styles({});

  return (
    <div className={slots.base({className})}>
      <div className={slots.wrap()}>
        {items.map((item, index) => (
          <div className={slots.item()} key={index}>
            <Image
              src={item.icon.url}
              alt='icon advantage'
              width={48}
              height={48}
              className={slots.icon()}
            />
            <div className={slots.title()}>
              {item.title}
            </div>
            <div className={slots.description()}>
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
