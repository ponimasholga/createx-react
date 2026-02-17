'use client';
import { styles } from './Price.styles';


interface PriceProps {
  basePrice: number;
  oldPrice: number;
  discountPercent: number;
  view: 'start' | 'end'
}

export function Price({ basePrice, oldPrice, discountPercent = 0, view = 'start'}: PriceProps) {
  const slots = styles({ view });

  return (
    <div className={slots.base()}>
      {discountPercent > 0 && (
      <div className={slots.info()}>
        <div className={slots.oldPrice()}>{oldPrice} ₽</div>
        <div className={slots.discountPercent()}>
          -{discountPercent}%
        </div>
      </div>
      )}  
    
      <div className="current-price font-bold text-2xl">{basePrice} ₽</div>
      
    </div>
  );
}
