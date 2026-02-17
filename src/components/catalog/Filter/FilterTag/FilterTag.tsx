'use client';

import React from 'react';
import { styles } from './FilterTag.styles';

type Tag = {
  slug: string;
  name: string;
}

interface FilterTagProps {
  tag: Tag,
  onClick: () => void;
}

export function FilterTag({ tag, onClick }: FilterTagProps) {
  const slots = styles();

  return (
    <div className={slots.base()}>
      <div className={slots.item()}>
        <span>{tag.name}</span>
        <button className={slots.close()} onClick={onClick}>×</button>
      </div>
    </div>
  );
}
