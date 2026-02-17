'use client';

import React from 'react';
import Image from 'next/image';

import { ContactForm } from '@/components/features/form/ContactForm/ContactForm';

import { useTranslations } from 'next-intl';

import { styles } from './ContactsFormSection.styles';

export interface ContactsFormSectionProps {
}

export function ContactsFormSection({  }: ContactsFormSectionProps) {
  const slots = styles();
  const t = useTranslations('form.title');

  return (
    <div className={slots.base()}>
      <div className={slots.wrap()}>
        <h2 className={slots.title()}>{t('contacts_us_title')}</h2>
        <div className={slots.description()}>
          {t('contacts_us_description')}
        </div>
        
        <div className={slots.section()}>
          <Image
            src='/image/back/ContactsForm.jpg'
            width={485}
            height={586}
            alt='ContactsForm'
            className={slots.image()}
          />
          <div className={slots.wrapForm()}>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
