'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { OurCoreValues } from './OurCoreValues';

const meta: Meta<typeof OurCoreValues> = {
  title: 'Sections/OurCoreValues',
  component: OurCoreValues,
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;

type Story = StoryObj<typeof OurCoreValues>;

export const Default: Story = {
    args: {
      items: [
        {
          title: 'Quality',
          description: 'Culpa nostrud commodo ea consequat aliquip reprehenderit. Veniam velit nostrud aliquip sunt.',
          icon: {
            id: 1,
            url: '/icon/advantages/ic-helmet.svg',
          },
        },
        {
          title: 'Safety',
          description: 'Anim reprehenderit sint voluptate exercitation adipisicing laborum adipisicing. Minim empor est ea.',
          icon: {
            id: 1,
            url: '/icon/advantages/ic-helmet.svg',
          },
        },
        {
          title: 'Comfort',
          description: 'Sit veniam aute dolore adipisicing nulla sit culpa. Minim mollit voluptate ullamco proident ea ad.',
          icon: {
            id: 1,
            url: '/icon/advantages/ic-helmet.svg',
          },
        }
      ]
     },
};
  
export const DarkTheme: Story = {
  args: {
    variant: 'dark',
    items: [
      {
        title: 'Fixed Terms & Cost',
        description: 'Culpa nostrud commodo ea consequat aliquip reprehenderit. Veniam velit nostrud aliquip sunt.',
        icon: {
          id: 1,
          url: '/icon/advantages/ic-helmet.svg',
        },
      },
      {
        title: 'Qualified Workers',
        description: 'Anim reprehenderit sint voluptate exercitation adipisicing laborum adipisicing. Minim empor est ea.',
        icon: {
          id: 1,
          url: '/icon/advantages/ic-helmet.svg',
        },
      },
      {
        title: 'Supervision & Control',
        description: 'Sit veniam aute dolore adipisicing nulla sit culpa. Minim mollit voluptate ullamco proident ea ad.',
        icon: {
          id: 1,
          url: '/icon/advantages/ic-helmet.svg',
        },
      }
    ]
   },
};