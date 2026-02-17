// components/ui/form/TextArea/TextArea.tsx
'use client';

import React, { ChangeEvent } from 'react';
import { styles } from './TextArea.styles';

export interface TextAreaProps {
  label?: string;
  placeholder: string;
  textAreaClass?: string;
  required?: boolean;
  disabled?: boolean;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  name?: string;
  error?: string;
  // Для react-hook-form
  ref?: React.Ref<HTMLTextAreaElement>;
}

export function TextArea({
  label,
  placeholder,
  required,
  disabled,
  textAreaClass,
  value,
  onChange,
  onBlur,
  name,
  error,
  ref,
}: TextAreaProps) {
  const slots = styles();

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    if (onChange) {
      onChange(e);
    }
  };

  const handleBlur = (e: ChangeEvent<HTMLTextAreaElement>) => {
    if (onBlur) {
      onBlur(e);
    }
  };

  return (
    <fieldset className={slots.base()}>
      {label && (
        <label htmlFor={name} className={slots.label()}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        name={name}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        className={slots.textArea({ 
          className: `${textAreaClass || ''} ${error ? 'border-red-500' : ''}`
        })}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </fieldset>
  );
}