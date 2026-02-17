'use client';

import React from 'react';
import { styles } from './Radio.styles';

export interface RadioProps {
  label?: string;
  required?: boolean;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
}

export function Radio({ label, required, value,  checked, onChange }: RadioProps) {

  const id = React.useId();

  const handleChange = () => {
    onChange(value);
  };

  const slots = styles({checked});

  return (
    <fieldset className={slots.base()}>
      <input
        id={id}
        type="radio"
        required={required}
        className={slots.checkbox()}
        value={value}
        checked={checked}
        onChange={handleChange}
      />
      <div className={slots.customRadio()}>
        {checked && (
          <span className={slots.customRadioIcon()}></span>
        )}
      </div>
      {label && (
        <label htmlFor={id} className={slots.label()}>
          {label}
          {required && <span>*</span>}
        </label>
      )}
    </fieldset>
  );
}
