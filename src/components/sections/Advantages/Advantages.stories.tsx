'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Advantages } from './Advantages';

const meta: Meta<typeof Advantages> = {
  title: 'sections/Advantages',
  component: Advantages,
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;

type Story = StoryObj<typeof Advantages>;


export const Default: Story = {
  args: {
    items: [
      {
        documentId: '1e2e3e',
        title: '60%',
        description: 'Clients on the recommendation of friends',
        icon: {
          url: '/icon/advantages/ic-like.svg',
        },
      },
      {
        documentId: '1e2e3e',
        title: '2400+',
        description: 'Apartments renovated',
        icon: {
          url: '/icon/advantages/ic-painting.svg',
        },
      },
      {
        documentId: '1e2e3e',
        title: '670',
        description: 'Qualified specialists',
        icon: {
          url: '/icon/advantages/ic-helmet.svg',
        },
      },
      {
        documentId: '1e2e3e',
        title: <>150000+ m<sup>2</sup></>,
        description: 'Finishing work was carried out',
        icon: {
          url: '/icon/advantages/ic-pantone.svg',
        },
      },
    ]
  },
};