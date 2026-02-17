'use client';

import React from 'react';
import { styles } from './Clients.styles';
import { ClientAttributes } from '@/types/strapi'

export interface ClientsProps {
  clients: ClientAttributes[];
  className?: string;
  title: string
}

export function Clients({
  title,
  clients,
  className,
  }: ClientsProps) {

  const slots = styles({});

  return (
    <div className={slots.base({className})}>
      <div className={slots.wrap()}>
        <h1 className={slots.heading()}>{title}</h1>
          {clients.map((client, index) => (
            <div key={index}>
              {client.logo.url}
            </div>
          ))}
      </div>
    </div>
  );
}
