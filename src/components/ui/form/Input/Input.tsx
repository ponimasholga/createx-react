// components/ui/form/Input/Input.tsx
'use client';

import React, { useState } from 'react';
import { styles } from './Input.styles';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  placeholder: string;
  required: boolean | undefined;
  inputClass?: string;
  colorScheme: 'white' | 'grey';
  error?: string;
  type?: string;
}

export function Input({
  label,
  placeholder,
  required,
  inputClass,
  colorScheme = 'white',
  error,
  type = 'text',
  ...rest
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const slots = styles();

  const inputType = type === 'password' && showPassword ? 'text' : type;

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <fieldset className={slots.base()}>
      {label && (
        <label htmlFor={rest.id} className={slots.label()}>
          {label}
          {required && <span>*</span>}
        </label>
      )}
      
      <div className={slots.inputWrapper()}>
        <input
          type={inputType}
          placeholder={placeholder}
          required={required}
          className={slots.input({ className: inputClass, colorScheme, hasPasswordToggle: type === 'password' })}
          {...rest}
        />
        
        {type === 'password' && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className={slots.passwordToggle()}
            tabIndex={-1}
          >
            {showPassword ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
                <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
                <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
                <line x1="2" y1="2" x2="22" y2="22"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            )}
          </button>
        )}
      </div>
      
      {error && <p className={slots.error()}>{error}</p>}
    </fieldset>
  );
}