'use client';

import React, { useState } from 'react';
import Image from 'next/image';

import { FilterAttributes } from '@/types/strapi'

import { useTranslations } from 'next-intl';

import { styles } from './FilterButtons.styles';

export interface FilterButtonsProps {
  typeImage: boolean;
  items: FilterAttributes[];
  className?: string;
  classItems?: string;
}

export function FilterButtons({
  items,
  typeImage,
  className,
  classItems
  }: FilterButtonsProps) {
  const slots = styles({});

  const [activeIndex, setActiveIndex] = useState(0);

  const handleClick = (index: number, label: string) => {
    setActiveIndex(index);
  };

  const t = useTranslations('common');

  return (
    <div className={slots.base({className})}>
        <div
          className={slots.item({
            className: classItems,
            itemImage: typeImage,
            active: activeIndex === 0
          })}
          onClick={() => {
            handleClick(0, 'Все');
          }}
      >
        <div  className={slots.iconWrap()}>
          <Image 
            src='/icon/ic-house.svg'
            width={48}
            height={48}
            alt="all projects"
            className={slots.icon({
              active: activeIndex === 0
            })}
          />
          <Image 
            src='/icon/ic-house-white.svg'
            width={48}
            height={48}
            alt="all projects"
            className={slots.iconHover({
              active: activeIndex === 0
            })}
          />
        </div>
          {t('all_projects')}
        </div>
      {items.map((item, index) => (
        <div
          key={index + 1}
          className={slots.item({
            className: classItems,
            itemImage: typeImage,
            active: activeIndex === index + 1
          })}
          onClick={() => {
            handleClick(index + 1, item.label);
          }}
        >
          
        <div  className={slots.iconWrap()}>
            <Image 
              src={`http://localhost:1337${item.icon_default.url}`}
              width={48}
              height={48}
              alt={item.label}
              className={slots.icon({
              active: activeIndex === index + 1
            })}
            />
            <Image 
              src={`http://localhost:1337${item.icon_white.url}`}
              width={48}
              height={48}
              alt={item.label}
              className={slots.iconHover({
              active: activeIndex === index + 1
            })}
            />
          </div>
          {item.label}
        </div>
      ))}
    </div>
  );
}
