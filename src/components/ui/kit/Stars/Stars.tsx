'use client';

import React, {  } from 'react';

import { Star, StarOff } from 'lucide-react';

import { styles } from './Stars.styles';

export interface StarsProps {
  rating: number;
  size: number;
  className?: string;
}

export function Stars({ rating = 0, size = 24, className = "" }: StarsProps) {

  const slots = styles();

  return (
    <div className={slots.base()}>
      {[...Array(5)].map((_, index) => (
        <Star
          key={index}
          size={size}
          className={index < rating ? 'star-filled' : 'star-empty'}
          fill={index < rating ? "#FF5A30" : "none"}
          stroke="#FF5A30"
        />
      ))}
    </div>
  );
}