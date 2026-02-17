'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface RatingProps {
  value?: number;
  onChange?: (rating: number) => void;
  readOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Rating({ 
  value = 0, 
  onChange, 
  readOnly = false,
  size = 'md'
}: RatingProps) {
  const [hover, setHover] = useState<number>(0);
  
  const sizes = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-9 h-9'
  };
  
  const handleClick = (rating: number) => {
    if (!readOnly && onChange) {
      onChange(rating);
    }
  };
  
  const handleMouseEnter = (rating: number) => {
    if (!readOnly) {
      setHover(rating);
    }
  };
  
  const handleMouseLeave = () => {
    if (!readOnly) {
      setHover(0);
    }
  };
  
  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly}
          onClick={() => handleClick(star)}
          onMouseEnter={() => handleMouseEnter(star)}
          onMouseLeave={handleMouseLeave}
          className={`p-1 ${readOnly ? 'cursor-default' : 'cursor-pointer'}`}
        >
          <Star
            className={`${sizes[size]} ${
              star <= (hover || (value || 0))
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-gray-200 text-gray-300'
            }`}
          />
        </button>
      ))}
      {(value || 0) > 0 && !readOnly && (
        <span className="ml-2 text-sm text-gray-600">
          {value} из 5
        </span>
      )}
    </div>
  );
}