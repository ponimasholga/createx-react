'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Office } from './Office';

const meta: Meta<typeof Office> = {
  title: 'ui/kit/Office',
  component: Office,
};

export default meta;

type Story = StoryObj<typeof Office>;

export const Default: Story = {
  args: {
    office: {
      title: 'New Jersey, USA',
      address: '2464 Royal Ln. Mesa, New Jersey 45463',
      map: '#',
      phone: '(405) 555-0128',
      email: 'hello@createx.com',
      schedule: 'Mon - Fri 9:00 - 18:00'
    }
  },
};
