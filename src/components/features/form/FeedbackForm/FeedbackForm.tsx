'use client';

import React from 'react';
import { Input } from '@/components/ui/form/Input/Input';
import { TextArea } from '@/components/ui/form/TextArea/TextArea';
import { Checkbox } from '@/components/ui/form/Checkbox/Checkbox';
import { Button } from '@/components/ui/Button/Button';

import { useTranslations } from 'next-intl';

import { styles } from '../FeedbackForm/FeedbackForm.styles';

export interface FeedbackFormProps {
  className?: string;
  title?: string;
}

export function FeedbackForm({
  title,
  className
  }: FeedbackFormProps) {

  const slots = styles();
  const t = useTranslations('form');

  return (
    <div  className={slots.base()}>
      {title && (
        <div className={slots.title()}>{title}</div>
       )}
      
      <form className={slots.form()}>
        <div className={slots.body()}>
          <Input 
            label={t('name')}
            placeholder={t('your_name')}
            required={true}
          />
          <Input 
            label={t('phone')}
            placeholder={t('your_phone_number')}
            required={true}
          />
          <Input 
            label={t('email')}
            placeholder={t('your_working_email')}
            required={false}
          />
          <TextArea 
            label={t('message')}
            placeholder={t('your_message')}
            required={true}
          />

          <Checkbox 
            label={t('agree')}
            required={true}
          />

          <Button>
            {t('send_request')}
          </Button>
        </div>
      </form>
    </div>
   
  );
}
