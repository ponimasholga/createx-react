'use client';

import React from 'react';
import { CharacteristicType} from '@/types/strapi';

import { styles } from './Description.styles';

export interface DescriptionProps {
  description:  React.ReactNode;
}

export function Description({
    description,
  }: DescriptionProps) {

  const slots = styles();
  
  return (
    <div className={slots.base()}>
      {description}
    </div>
  );
}
