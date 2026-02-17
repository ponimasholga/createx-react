'use client';

import React from 'react';
import { styles } from './FilterProjects.styles';
import { FilterButtons} from '@/components/ui/kit/FilterButtons/FilterButtons';
import { WorkList} from '@/components/features/WorkList/WorkList';
import { ProjectPreviewType, FilterAttributes } from '@/types/strapi'

export interface FilterProjectsProps {
  projectsItems: ProjectPreviewType[],
  filterItems: FilterAttributes[],
  typeImage: boolean;
  classItems: string;
}

export function FilterProjects({
  filterItems,
  typeImage,
  classItems,
  projectsItems
  }: FilterProjectsProps) {

  const slots = styles();

  return (
    <section className={slots.base()}>
      <FilterButtons items={filterItems} typeImage={typeImage} classItems="w-[calc(100%/5)]"/>
      <WorkList items={projectsItems}/>
    </section>
  );
}
