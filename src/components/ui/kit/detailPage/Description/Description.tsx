'use client';

import React from 'react';

import { styles } from './Description.styles';


export interface DescriptionProps {
  description: string;
  className?: string;
}

export function Description({
  description,
  className,
  }: DescriptionProps) {

  const slots = styles({});

  return (
    <div className={slots.base({className})}>
      {description}
    </div>
  );
}
