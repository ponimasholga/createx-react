// components/ui/form/SuccessMessage/SuccessMessage.tsx
'use client';

import React from 'react';
import { CheckCircle } from 'lucide-react';

import { useTranslations } from 'next-intl';

import { styles } from './SuccessMessage.styles';
import { Button } from '../../Button/Button';

export interface SuccessMessageProps {
  className?: string;
  title?: string;
  message?: string;
  onClose: () => void;
}

export function SuccessMessage({
  className,
  title,
  message,
  onClose,
}: SuccessMessageProps) {

  const t = useTranslations("form");
  const slots = styles();

  const handleButtonClick = () => {
    onClose();
  }

  return (
    <div className={slots.base({ className })}>
      <div className={slots.successMessage()}>
        <div className={slots.successMessageTop()}>
          <CheckCircle className={slots.successMessageIcon()} />
        </div>
        {title && (
          <h3 className={slots.successMessageTitle()} >
            {title}
          </h3>
        )}

        {message && (
          <p  className={slots.successMessageText()}>
            {message}
          </p>
        )}
        
        
        <Button
          onClick={handleButtonClick}
        >
          {t('close')}
        </Button>
      </div>
    </div>
  );
}