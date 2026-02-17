'use client';

import React from 'react';
import { styles } from './Vacancy.styles';

import { VacancyType } from '@/types/strapi'
import Image from 'next/image';
import { Button } from '@/components/ui/Button/Button';
import { NewsletterForm } from '@/components/features/form/NewsletterForm/NewsletterForm';
import { useTranslations } from 'next-intl';
import { useModal } from '@/components/ui/kit/Modal/Modal';

export interface VacancyProps {
  vacancy: VacancyType;
  className?: string;
}

export function Vacancy({
  vacancy,
  className,
  }: VacancyProps) {
  const slots = styles();

  const t = useTranslations('form');
 const { openModal } = useModal();

  const handleSubscribe = () => {
    openModal(<NewsletterForm />, 'Subscribe to our newsletter');
  };

  const handleSendCV = () => {
    openModal(<NewsletterForm />, t('send_cv'));
  };
  return (
    <div className={slots.base({ className })}>
      <div className={slots.main()}>
        <div className={slots.info()}>
          <div className={slots.infoItem()}>
            <Image 
              src='/icon/marker.svg'
              width={11}
              height={14}
              alt='photo'
              className={slots.icon()}
            />
            {vacancy.address}
          </div>
          <span className={slots.separator()}></span>
       
          <div className={slots.infoItem()}>
            <div className={slots.icon()}>
              <Image 
                src='/icon/clock.svg'
                width={16}
                height={16}
                alt='clock'
              />
            </div>  
            {vacancy.time}
          </div>  
        </div>
        <div className={slots.title()}>
          {vacancy.title}
        </div> 
      </div>
      <Button>
        {t('apply')}
      </Button>

    </div>
  );
}
