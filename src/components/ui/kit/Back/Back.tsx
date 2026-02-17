'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { styles } from './Back.styles';

export interface BackProps {
  label?: string;
  link: string;
}

export function Back({ label, link }: BackProps) {

  const slots = styles();

  return (
    <Link 
      href={link}
      className={slots.base()}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" >
        <path d="M15 18l-6-6 6-6"/>
      </svg>
      {label && (
        <span>{label}</span>
      )}
    </Link>
  );
}