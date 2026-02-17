'use client';

import React from 'react';
import { styles } from './Team.styles';
import { TeamList } from '@/components/features/TeamList/TeamList';
import { TeamType } from '@/types/strapi';

import { useTranslations } from 'next-intl';
import Link from 'next/link';

export interface TeamProps {
  items: TeamType[];
  className?: string;
}

export function Team({
    items,
    className
  }: TeamProps) {
  const slots = styles({className});
  const t = useTranslations();

  return (
    <section className={slots.base()}>
      <div className={slots.wrap()}>
        <h2 className={slots.title()}>{t('teams.our_team_title')}</h2>
        <div className={slots.description()}>{t('teams.our_team_description')}</div>
        <div >
          <TeamList items={items}/>
        </div>
        <div className={slots.info()}>
          <div className={slots.infoText()}>
            <span>{t('teams.info')}</span>
            <Link href="/vacancies" className={slots.infoTextLink()}>
             {t('teams.info_link')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
