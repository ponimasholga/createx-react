'use client';

import React from 'react';

import { Office } from '@/components/ui/kit/Office/Office';

import { useTranslations } from 'next-intl';

import { OfficeType } from '@/types/strapi'

import { styles } from './Offices.styles';

export interface OfficesProps {
  offices: OfficeType[]
}

export function Offices({
  offices
  }: OfficesProps) {
  const slots = styles();
  const t = useTranslations("offices");

  return (
    
    <section className={slots.base()}>
      <div className={slots.wrap()}>
        <h2 className={slots.title()}>{t('our_offices')}</h2>
        <div className={slots.description()}>{t('our_offices_description')}</div>
          <div className={slots.list()}>
            {offices.map((office, index) => (
              <React.Fragment key={index}>
                <Office
                  office={office}
                />
                {index < (offices.length - 1) && <span className={slots.separator()}/>}
              </React.Fragment>
            ))}
        </div>
      </div>
    </section>
  );
}
