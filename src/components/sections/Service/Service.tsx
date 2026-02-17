'use client';

import React from 'react';
import Link from 'next/link';

import { ServiceItem } from './ServiceItem/ServiceItem';

import { useTranslations } from 'next-intl';

import { ServicePreviewAttributes } from '@/types/strapi';

import { styles } from './Service.styles';

export interface ServiceProps {
  items: ServicePreviewAttributes[];
  locale: string;
}

export function Service({ items, locale }: ServiceProps) {
  const t = useTranslations('service')
  const slots = styles()

  return (
    <section className={slots.base()}>
      <div className={slots.wrap()}>
        <h2 className={slots.title()}>{t('our_services')}</h2>
        <div className={slots.description()}>{t('services_description')}</div>
        <div className={slots.list()}>
          {items.map((item, index) => (
            <ServiceItem locale={locale} key={index} item={item} />
          ))}
        </div>
        <div className={slots.info()}>
          <div className={slots.infoText()}>{t('learn_more')}</div>
          <Link
            href="/services/"
            className='link-primary-full'
          >
            {t('view_services')}
          </Link>
        </div>
      </div>
    </section>
  );
}
