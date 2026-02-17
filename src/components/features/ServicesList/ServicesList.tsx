'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { styles } from './ServicesList.styles';

import { ServiceAttributes } from '@/types/strapi';

import { useTranslations } from 'next-intl';

export interface ServicesListProps {
  services: ServiceAttributes[];
}

export function ServicesList({ services }: ServicesListProps) {
  const slots = styles();
  const t = useTranslations('common');

  return (
    <section className={slots.base()}>
      <div className={slots.list()}>
        {services.map((service, index) => {
          const linkObj = {
            url: `/services/${service.slug}`,
          };

          return (
            <div className={slots.item()} key={index}>
              <div className={slots.logoWrap()}>
                {service.poster?.url && (
                  <Image
                    src={`http://localhost:1337${service.poster.url}`}
                    width={575}
                    height={420}
                    alt={service.title}
                    className={slots.logo()}
                  />
                )}
              </div>
              <div className={slots.body()}>
                <div className={slots.title()}>{service.title}</div>
                <div className={slots.description()}>{service.description}</div>
                <Link className='link mt-12' href={linkObj.url}>{t('learn_more')}</Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
