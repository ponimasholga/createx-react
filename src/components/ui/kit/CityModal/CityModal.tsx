'use client';

import { useState } from 'react';
import { useCity } from '@/contexts/CityContext';

import { useTranslations } from 'next-intl';

import { cityType } from '@/types/strapi';
import { styles } from './CityModal.styles';

import { 
  X
} from 'lucide-react';

export function CityModal() {
  const t = useTranslations('city_modal');

  const {
    cities,
    setCurrentCity,
    closeModal,
    isModalOpen
  } = useCity();

  const [search, setSearch] = useState('');

  if (!isModalOpen) {
    return null;
  }

  const filteredCities = cities.filter((city: cityType) => {
    if (!search) return true;
    
    const query = search.toLowerCase();
    return (
      city.name.toLowerCase().includes(query) ||
      (city.slug && city.slug.toLowerCase().includes(query))
    );
  });



  const slots = styles();

  return (
    <div className={slots.base({
      open: isModalOpen
    })}>
      <div className={slots.back()}>
        <div 
          className={slots.overlay()}
          onClick={closeModal}
        />
        <div className={slots.wrap()}>
          <div className={slots.head()}>
            <h2 className={slots.heading()}>{t('text')}</h2>
            <button
              onClick={closeModal}
              className={slots.close()}
            >
              <X className={slots.closeIcon()} />
            </button>
          </div>

          <div className={slots.body()}>
            <div className={slots.searchWrap()}>
              <input
                type="text"
                className={slots.search()}
                placeholder={t('search')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className={slots.list()}>
              {filteredCities.map((city: cityType, index: number) => (
                <div 
                  className={slots.city()}
                  key={index} 
                  onClick={() => {
                    setCurrentCity(city);
                    closeModal();
                  }}
                >
                  {city.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}