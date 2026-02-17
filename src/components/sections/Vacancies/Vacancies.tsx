'use client';

import React from 'react';
import { Vacancy } from '@/components/ui/kit/Vacancy/Vacancy';
import { Button } from '@/components/ui/Button/Button';
import { NewsletterForm } from '@/components/features/form/NewsletterForm/NewsletterForm';
import { useTranslations } from 'next-intl';
import { useModal } from '@/components/ui/kit/Modal/Modal';
import { styles } from './Vacancies.styles';

import { VacancyType } from '@/types/strapi'

export interface VacanciesProps {
  vacancies: VacancyType[];
  className?: string;
}

export function Vacancies({
  vacancies,
  className,
  }: VacanciesProps) {

  const slots = styles();
  const t = useTranslations('form');
  const vacanciesText = useTranslations('vacancies');

  const { openModal } = useModal();

  const handleSubscribe = () => {
    openModal(<NewsletterForm />, t('title.form_subscribe'));
  };

  const handleSendCV = () => {
    openModal(<NewsletterForm />, t('send_cv'));
  };
  return (
    <div className={slots.base({className})}>
      <div className={slots.wrap()}>
        <div className={slots.vacancies()}>
          {vacancies.map((vacancy, index) => (
            <Vacancy key={index} vacancy={vacancy} />
          ))}
        </div>
        <div className={slots.info()}>
          <h3 className={slots.title()}>{vacanciesText('title')}</h3>
          <div className={slots.infoText()}>{vacanciesText('text')}</div>
          <div className={slots.infoBtn()}>
            <Button onClick={handleSubscribe}>
              {t('subscribe')}
            </Button>
            <Button onClick={handleSendCV}>
              {t('send_cv')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
