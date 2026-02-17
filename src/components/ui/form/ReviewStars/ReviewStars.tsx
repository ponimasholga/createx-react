'use client';

import React, { useState } from 'react';

import { Star, StarHalf } from 'lucide-react';

import { styles } from './ReviewStars.styles';

export interface ReviewStarsProps {
  size?: number
  rating: number
  onRatingChange: (value: number) => void; 
}

export function ReviewStars({ size = 24, rating, onRatingChange }: ReviewStarsProps) {
  const [hover, setHover] = useState(0);
  const totalStars = 5

  const handleClick = (starValue: number) => {
    onRatingChange(starValue);
  };

  const handleMouseEnter = (starValue: number) => {
    setHover(starValue);
  };

  const handleMouseLeave = () => {
    setHover(0);
  };

  const getStarIcon = (starValue: number) => {
    const currentRating = hover || rating;
    if (starValue <= currentRating - 0.5) return Star;
    if (starValue - 0.5 <= currentRating && currentRating < starValue) return StarHalf;
    return Star;
  };

  const isFilled = (starValue: number) => {
    const currentRating = hover || rating;
    return starValue <= currentRating;
  };

  const slots = styles();

  return (
    <div className={slots.base()}>
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        const StarIcon = getStarIcon(starValue);
        const filled = isFilled(starValue);

        return (
          <div
            key={starValue}
            onClick={() => handleClick(starValue)}
            onMouseEnter={() => handleMouseEnter(starValue)}
            onMouseLeave={handleMouseLeave}
            style={{
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <StarIcon
              fill={filled ? 'currentColor' : 'none'}
              strokeWidth={filled ? 0 : 2}
              size={size}
              color={filled ? '#ffc107' : '#d1d5db'}
            />
          </div>
        );
      })}
    </div>
  );
}
