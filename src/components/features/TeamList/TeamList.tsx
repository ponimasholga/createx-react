'use client';

import React from 'react';
import { styles } from './TeamList.styles';
import { TeamCard } from '@/components/ui/kit/TeamCard/TeamCard';
import { TeamType } from '@/types/strapi';

export interface TeamListProps {
  items: TeamType[]
}

export function TeamList({
    items
  }: TeamListProps) {

  const slots = styles();

  return (
    <section className={slots.base()}>
      <div className={slots.wrap()}>
          <div className={slots.list()}>
            {items.map((item, index) => (
              <TeamCard
                className={slots.item()}
                key={index}
                item={item}
              />
            ))}
        </div>
      </div>
    </section>
  );
}
