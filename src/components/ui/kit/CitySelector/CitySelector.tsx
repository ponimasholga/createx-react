'use client';

import { useCity } from '@/contexts/CityContext';

import { MapPin } from 'lucide-react';

import { useTranslations } from 'next-intl';

import { styles } from './CitySelector.styles';

export function CitySelector() {
  const { currentCity, openModal, isDetecting } = useCity();

  const t = useTranslations('city_selector');
  const slots = styles();

  return (
    <div className={slots.base()}>
      {isDetecting ? (
        <div className={slots.spinWrap()}>
          <div className={slots.spin()}></div>
          <span>{t('spin')}</span>
        </div>
      ) : (
        <button
          onClick={openModal}
          className={slots.btn()}
        >
          <MapPin className={slots.btnIcon()} />
          
          {currentCity ? (
            <div className={slots.textWrap()}>
              <span className={slots.name()}>{currentCity.name}</span>
            </div>
          ) : (
            <div className={slots.textWrap()}>
              <span className={slots.info()}>{t('text')}</span>
            </div>
          )}
        </button>
      )}
    </div>
  );
}