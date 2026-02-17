
'use client';

import React from 'react';

import { Description, Field, Label, Select } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'

import { styles } from './SelectCustom.styles';

type SortOption = {
  value: string; 
  label: string;
}


export interface SelectCustomProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: SortOption[];
  className?: string;
}

export function SelectCustom({
  label,
  value,
  onChange,
  options,
  className
}: SelectCustomProps) {
  const slots = styles();

  return (
    <div className={slots.base()}>
      <Field>
        {label && (
          <Label className={slots.label()}>{label}</Label>
        )}
        
        {/*<Description className="text-sm/6 text-white/50">This will be visible to clients on the project.</Description> */}
        <div className="relative">
          <Select
            className={slots.select()}
            onChange={onChange}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <ChevronDownIcon
            className={slots.icon()}
            aria-hidden="true"
          />
        </div>
      </Field>
    </div>
  )
}
