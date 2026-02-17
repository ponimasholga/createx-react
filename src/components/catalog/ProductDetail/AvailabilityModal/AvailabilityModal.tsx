'use client';

import React, { useEffect } from 'react';

import { StoreType } from '@/types/product';

import { useTranslations } from 'next-intl';

import { styles } from './AvailabilityModal.styles';


export interface AvailabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  stores: StoreType[];
  productName: string;
  productSlug: string;
}

export function AvailabilityModal({
  isOpen,
  onClose,
  stores,
  productName,
  productSlug
}: AvailabilityModalProps) {
  const t = useTranslations('availability_modal');
  const slots = styles();

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const getStoreQuantityForProduct = (store: StoreType): number => {
    const stock = store.stocks?.find(
      (stock) => stock.product?.slug === productSlug
    );
    return stock?.quantity || 0;
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  const availableStores = stores.filter(store => getStoreQuantityForProduct(store) > 0);

  return (
    <div 
      className={slots.overlay({
        isOpen: isOpen
      })}
      onClick={handleOverlayClick}
    >
      <div className={slots.modal({
        isOpen: isOpen
      })}>
        <div className={slots.header()}>
          <div className={slots.headerContent()}>
            <h2 className={slots.title()}>
              {t('availability_in_stores')}
            </h2>
            <p className={slots.subtitle()}>
              {productName}
            </p>
          </div>
          <button
            className={slots.closeButton()}
            onClick={onClose}
            aria-label="Закрыть"
          >
            ✕
          </button>
        </div>

        <div className={slots.content()}>
          {availableStores.length > 0 ? (
            <div className={slots.storesList()}>
              {availableStores.map((store) => {
                const quantity = getStoreQuantityForProduct(store); // Получаем количество для этого магазина
                
                return (
                  <div className={slots.storeCard()} key={store.documentId}>
                    <div className={slots.storeMain()}>
                      <div className={slots.storeHeader()}>
                        <div className={slots.storeName()}>
                          {store.name}
                        </div>
                      </div>
                      
                      <div className={slots.storeAddress()}>
                        {store.address}
                      </div>

                      {(store.distance || store.openingHours || store.phone) && (
                        <div className={slots.storeDetails()}>
                          {store.distance && (
                            <div className={slots.storeDistance()}>
                              <span className={slots.detailIcon()}>📍</span>
                              {store.distance}
                            </div>
                          )}
                          {store.openingHours && (
                            <div className={slots.storeHours()}>
                              <span className={slots.detailIcon()}>🕒</span>
                              {store.openingHours}
                            </div>
                          )}
                          {store.phone && (
                            <div className={slots.storePhone()}>
                              <span className={slots.detailIcon()}>📞</span>
                              {store.phone}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className={slots.storeActions()}>
                      <div className={slots.quantityWrapper()}>
                        <div className={slots.quantityLabel()}>
                          {t('in_stock')}:
                        </div>
                        <div className={slots.quantityValue()}>
                          {quantity} шт. {/* Используем переменную quantity */}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={slots.noStores()}>
              <div className={slots.noStoresIcon()}>📭</div>
              <p className={slots.noStoresText()}>
                {t('not_available_in_all')}
              </p>
            </div>
          )}
        </div>

        <div className={slots.footer()}>
          <p className={slots.footerText()}>
            {t('info')}<br/>
            {t('info_more')}
          </p>
          <button
            className={slots.closeModalButton()}
            onClick={onClose}
          >
            {t('closed')}
          </button>
        </div>
      </div>
    </div>
  );
}