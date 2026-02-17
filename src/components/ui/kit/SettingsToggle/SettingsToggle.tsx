'use client';

import { Switch } from '@headlessui/react';
import React, { useRef, useEffect } from 'react';

import Image from 'next/image';

import { styles } from './SettingsToggle.styles';

export interface SettingsToggleProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  label: string;
  description?: string;
}

export function SettingsToggle({
  enabled,
  onChange,
  label,
  description,
}: SettingsToggleProps) {
  
  const slots = styles({ enabled });

  return (
    <div className={slots.base()}>
      <Switch
        checked={enabled}
        className={slots.switch()}
        onChange={onChange}
      >
        <span
          className={slots.switchIcon()}
        />
      </Switch>
      <span className={slots.switchLabel()}>{label}</span>
    </div>
  );
}