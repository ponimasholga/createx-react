'use client';

import React from 'react';
import { Scale } from 'lucide-react';
import { useComparisonStore } from '@/stores/comparisonStore';
import { styles } from './ComparisonButton.styles';

export interface ComparisonButtonProps {
  productDocumentId: string;
  isText?: boolean;
}

export function ComparisonButton({
  productDocumentId,
  isText = true,
}: ComparisonButtonProps) {
  const slots = styles();
  const { addToComparison, removeFromComparison, isInComparison } = useComparisonStore();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isInComparison(productDocumentId)) {
      removeFromComparison(productDocumentId);
    } else {
      addToComparison(productDocumentId);
    }
  };

  const isInCompare = isInComparison(productDocumentId);

  return (
    <button
      type="button"
      onClick={handleClick}
      className={slots.base()}
      aria-label={isInCompare ? 'Удалить из сравнения' : 'Добавить в сравнение'}
    >
      <Scale className={slots.icon()} />
      
      {isText && (
        <div className={slots.name()}>
          {isInCompare ? 'В сравнении' : 'В сравнение'}
        </div>
      )}
    </button>
  );
}