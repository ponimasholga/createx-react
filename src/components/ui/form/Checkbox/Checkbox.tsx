// Checkbox.tsx
'use client';

import React from 'react';
import { styles } from './Checkbox.styles';

export interface CheckboxProps {
  label?: string;
  required?: boolean;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  error?: string;
}

export function Checkbox({ 
  label, 
  required, 
  checked = false, 
  onChange,
  error 
}: CheckboxProps) {
  const slots = styles();
  const id = React.useId();

  // State to track checkbox checked status
  const [internalChecked, setInternalChecked] = React.useState(checked);

  // Update internal state when prop changes
  React.useEffect(() => {
    setInternalChecked(checked);
  }, [checked]);

  // Handle checkbox toggle
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newChecked = event.target.checked;
    setInternalChecked(newChecked);
    
    // Call external onChange if provided
    if (onChange) {
      onChange(newChecked);
    }
  };

  return (
    <div className={slots.wrapper()}>
      <fieldset className={slots.base()}>
        <input
          id={id}
          type="checkbox"
          required={required}
          className={slots.checkbox()}
          checked={internalChecked}
          onChange={handleChange}
        />
        <div className={slots.customCheckbox()}>
          {internalChecked && (
            <span>
              <svg
                width="10"
                height="8"
                viewBox="0 0 10 8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M9.82771 0.195262C10.0574 0.455612 10.0574 0.877722 9.82771 1.13807L3.94536 7.80474C3.71564 8.06509 3.34319 8.06509 3.11347 7.80474L0.17229 4.4714C-0.05743 4.21105 -0.05743 3.78894 0.17229 3.5286C0.40201 3.26825 0.77446 3.26825 1.00418 3.5286L3.52941 6.39052L8.99582 0.195262C9.22554 -0.0650874 9.59799 -0.0650874 9.82771 0.195262Z"
                  fill="#FF5A30"
                />
              </svg>
            </span>
          )}
        </div>
        {label && (
          <label htmlFor={id} className={slots.label()}>
            {label}
            {required && <span>*</span>}
          </label>
        )}
      </fieldset>
      {error && (
        <div className={slots.error()}>
          {error}
        </div>
      )}
    </div>
  );
}