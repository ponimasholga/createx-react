'use client';

import React from 'react';
import Image from 'next/image';

import { FeedbackForm } from '@/components/features/form/FeedbackForm/FeedbackForm';

import { useTranslations } from 'next-intl';

import { styles } from './FeedbackFormSection.styles';

export interface FeedbackFormSectionProps {
}

export function FeedbackFormSection({  }: FeedbackFormSectionProps) {
  const slots = styles();
  const t = useTranslations('main_page');

  return (
    <div className={slots.base()}>
      <Image
        src='/image/back/FeedbackForm.jpg'
        width={1920}
        height={826}
        alt='FeedbackForm'
        className={slots.back()}
      />
      <div className={slots.wrap()}>
        <div className={slots.wrapForm()}>
          <FeedbackForm title={t('feedbackForm')}/>
        </div>
      </div>
    </div>
  );
}
