'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Facts } from './Facts';

const meta: Meta<typeof Facts> = {
  title: 'Sections/Facts',
  component: Facts,
    parameters: {
    layout: 'fullscreen'
  }
};

export default meta;

type Story = StoryObj<typeof Facts>;

export const Default: Story = {
  args: {
    items: [
      {
        documentId: '1',
        title: 'Totally satisfied clients',
        value: 98,
        symbol: '%'
      },
      {
        documentId: '2',
        title: 'Years of experience',
        value: 98,
      },
      {
        documentId: '3',
        title: 'Working hours spent',
        value: 9452,
      },
      {
        documentId: '4',
        title: 'Succeeded projects',
        value: 100,
        symbol: '%'
      }
    ]
  },
};
  