'use client';

import { useCity } from '@/contexts/CityContext';

import { MapPin, Check, X } from 'lucide-react';

import { useTranslations } from 'next-intl';

import { styles } from './CityConfirmation.styles';

export function CityConfirmation() {
  const {
    detectedCity,
    isConfirmationOpen,
    confirmCity,
    rejectCity,
    closeConfirmation
  } = useCity();

  if (!isConfirmationOpen || !detectedCity) {
    return null;
  }

  const t = useTranslations('city_confirmation');
  const slots = styles();

  return (
    <div className={slots.base()}>
      <div className={slots.back()}>
      <div 
        className={slots.overlay()}
        onClick={closeConfirmation}
      />

      <div className={slots.wrap()}>
        <div className={slots.body()}>
          <div className={slots.head()}>
            <MapPin  className={slots.headIcon()}/>
            <div>
              <h3 className={slots.headTitle()}>{t('title')}</h3>
            </div>
          </div>

          <div className={slots.city()}>
            {detectedCity.name}
          </div>

          <div className={slots.btn()}>
            <button
              onClick={confirmCity}
              className={slots.btnSuccess()}
            >
              <Check className={slots.btnIcon()} />
              {t('success')}
            </button>
            
            <button
              onClick={rejectCity}
              className={slots.btnCancel()}
            >
              <X className={slots.btnIcon()} />
               {t('cancel')}
            </button>

            <button
              onClick={closeConfirmation}
              className={slots.linkCancel()}
            >
              {t('not_now')}
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}