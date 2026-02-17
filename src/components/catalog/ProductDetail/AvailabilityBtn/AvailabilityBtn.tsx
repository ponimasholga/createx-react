'use client';
//isOpen: boolean;
//  onClose: () => void;
 // stores: StoreType[];
 // productName: string;
import React, { useEffect } from 'react';
import { styles } from './AvailabilityBtn.styles';

export interface StoreType {
  id: string;
  name: string;
  address: string;
  distance?: string;
  quantity: number;
  isOpen: boolean;
  openingHours?: string;
  phone?: string;
}

export interface AvailabilityBtnProps {
  onClick: () => void;
  count: number;
}

export function AvailabilityBtn({
  onClick,
  count
}: AvailabilityBtnProps) {

  const slots = styles();

  return (
    <div 
      className={slots.base()}
    >
      {count > 0 ? (
        <div
          className={slots.btn()}
          onClick={onClick}>
          <span className={slots.text()}>В наличии в {count} магазинах</span>
          <svg className={slots.icon()} fill="#FF5A30" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" data-qa="title-interactive-button" data-icons-pack="svg">
            <path fill="var(--i-color)" d="M12 2.25c-1.93 0-3.81.572-5.42 1.643a9.785 9.785 0 0 0-3.59 4.376 9.699 9.699 0 0 0-.55 5.633 9.66 9.66 0 0 0 2.67 4.992 9.738 9.738 0 0 0 10.62 2.114 9.765 9.765 0 0 0 4.38-3.591A9.738 9.738 0 0 0 18.89 5.11 9.785 9.785 0 0 0 12 2.25zm3.13 10.303-3.75 3.375a.77.77 0 0 1-.5.197.764.764 0 0 1-.31-.063.8.8 0 0 1-.25-.181.756.756 0 0 1-.19-.54.7.7 0 0 1 .24-.52L13.5 12l-3.13-2.822a.728.728 0 0 1-.23-.517.738.738 0 0 1 .19-.531.75.75 0 0 1 1.05-.058l3.75 3.375c.08.07.14.156.18.25a.775.775 0 0 1 0 .605.684.684 0 0 1-.18.25z"></path>
          </svg>
        </div>
      ) : (
        <div className={slots.noStockWrap()}>
          <span className={slots.noStock()}>
            <svg className={slots.noStockIcon()} fill="#FF0000" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" data-icons-pack="svg"><path fill="var(--i-color)" d="M12 2.25c-1.93 0-3.81.57-5.42 1.64-1.6 1.07-2.85 2.6-3.59 4.38s-.93 3.74-.55 5.63c.37 1.89 1.3 3.63 2.67 4.99 1.36 1.37 3.1 2.3 4.99 2.67 1.89.38 3.85.19 5.63-.55s3.31-1.99 4.38-3.59a9.75 9.75 0 0 0-1.22-12.31A9.75 9.75 0 0 0 12 2.25zm-.75 5.25a.75.75 0 0 1 1.5 0v5.25a.75.75 0 0 1-1.5 0V7.5zm.75 9.75c-.22 0-.44-.07-.63-.19-.18-.12-.32-.3-.41-.5-.08-.21-.11-.44-.06-.65.04-.22.15-.42.3-.58.16-.16.36-.26.58-.31.22-.04.44-.02.65.07.21.08.38.22.51.41.12.18.19.4.19.62 0 .3-.12.59-.33.8-.22.21-.5.33-.8.33z"></path></svg>
            Товар закончился
          </span>
        </div>
      )}
      
    </div>
  );
}