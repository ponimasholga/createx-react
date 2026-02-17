'use client';

import React from 'react';

import Link from 'next/link';

import { useTranslations } from 'next-intl';

import { OfficeType } from '@/types/strapi'

import { styles } from './Office.styles';

export interface OfficeProps {
  office: OfficeType;
  className?: string
}

export function Office({
  office,
  className
  }: OfficeProps) {
  const slots = styles();
  const t = useTranslations("common");

  return (
    <div 
      className={slots.base({className: className})}
    >
      <div className={slots.title()}>
        {office.title}
      </div>
      <div className={slots.address()}>
        {office.address}
      </div>
      <Link
        href={office.map}
        className={slots.map()}
      >
        {t('see_on_the_map')}
      </Link>
      <div className={slots.info()}>
        <div className={slots.infoItem()}>
          <span>{t('call')}:</span>
          <span className={slots.infoValue()}>{office.phone}</span>
        </div>
        <div className={slots.infoItem()}>
          <span>{t('email')}:</span>
          <span className={slots.infoValue()}>{office.email}</span>
        </div>
        <div className={slots.infoItem()}>
          <span>{t('schedule')}:</span>
          <span className={slots.infoValue()}>{office.schedule}</span>
        </div>
      </div>
    </div>
  );
}
