'use client';

import React from 'react';
import { styles } from './WorkList.styles';
import { ProjectCard } from '@/components/ui/kit/ProjectCard/ProjectCard';
import { ProjectPreviewType } from '@/types/strapi';

export interface WorkListProps {
  items: ProjectPreviewType[]
}

export function WorkList({
    items
  }: WorkListProps) {

  const slots = styles();

  return (
    <section className={slots.base()}>
      <div className={slots.wrap()}>
          <div className={slots.list()}>
            {items.map((item, index) => (
              <ProjectCard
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
