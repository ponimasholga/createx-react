'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Offices } from './Offices';

const meta: Meta<typeof Offices> = {
  title: 'Sections/Offices',
  component: Offices,
    parameters: {
    layout: 'fullscreen'
  }
};

export default meta;

type Story = StoryObj<typeof Offices>;

export const Default: Story = {
    args: {
      offices: [
        {
          title: 'New York, USA',
          address: '8502 Preston Rd. Inglewood, New York 98380',
          map: '#',
          phone: '(405) 555-0128',
          email: 'hello@createx.com',
          schedule: 'Mon - Fri 9:00 - 18:00'
        },
        {
          title: 'New York, USA',
          address: '8502 Preston Rd. Inglewood, New York 98380',
          map: '#',
          phone: '(405) 555-0128',
          email: 'hello@createx.com',
          schedule: 'Mon - Fri 9:00 - 18:00'
        },
        {
          title: 'New York, USA',
          address: '8502 Preston Rd. Inglewood, New York 98380',
          map: '#',
          phone: '(405) 555-0128',
          email: 'hello@createx.com',
          schedule: 'Mon - Fri 9:00 - 18:00'
        }
      ]
     },
};
  