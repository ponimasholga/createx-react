'use client';

import React from 'react';
import { styles } from './ProjectCard.styles';
import Link from 'next/link';
import Image from 'next/image';
import { ProjectPreviewType } from '@/types/strapi'


export interface ProjectCardProps {
  item: ProjectPreviewType;
  className?: string;
  imageClass?: string;
  descriptionClass?: string;
}

export function ProjectCard({
    item,
    className,
    imageClass,
    descriptionClass
  }: ProjectCardProps) {
  const slots = styles({});

  console.log('item', item)

  return (
    <Link 
      className={slots.base({className})}
      href={`/projects/${item.slug}`}
    >
      <div className={slots.wrap()}>
        <div className={slots.imageWrap({ className: imageClass })}>
          <Image 
            src={item.preview_image.url}
            width={600}
            height={306}
            alt={item.title}
            className={slots.image()}
          />
        </div>
        <div className={slots.body()}>
          <div className={slots.title()}>
            {item.title}
          </div>
          <div className={slots.type()}>
            {item.type}
          </div>
        </div>
      </div>
    </Link>
  );
}
