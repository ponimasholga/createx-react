'use client';

import React from 'react';
import { styles } from './OurCoreValuesItem.styles';
import Image from 'next/image';

import { CoreValueType } from '@/types/strapi'

interface ValueItemProps {
  item: CoreValueType;
  variant?: 'light' | 'dark';
}

export function OurCoreValuesItem({ item, variant = 'light' }: ValueItemProps) {
  const slots = styles({variant});

  return (
    <div className={slots.base({variant})}>
      <Image 
        src={item.icon.url}
        width={48}
        height={48}
        alt={item.label}
        className={slots.icon()}
      />
      <div className={slots.title()}>{item.label}</div>
      <div className={slots.description()}>{item.description}</div>
    </div>
  );
}
