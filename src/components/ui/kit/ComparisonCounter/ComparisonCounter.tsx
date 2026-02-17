'use client';

import React from 'react';

import { Scale } from 'lucide-react';

import { useComparisonCount } from '@/stores/comparisonStore';

import { styles } from './ComparisonCounter.styles';
import Link from 'next/link';

export interface ComparisonCounterProps {
}

export function ComparisonCounter({
}: ComparisonCounterProps) {
  const slots = styles();

  const count = useComparisonCount();

  return (
    <Link href="/compare" className={slots.base()}>
      <Scale className={slots.icon()} />
      {count > 0 && (
        <span className={slots.count()}>{count}</span>
      )}
    </Link>
    
  );
}