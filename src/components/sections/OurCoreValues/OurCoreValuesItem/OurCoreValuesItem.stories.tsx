'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { OurCoreValuesItem } from './OurCoreValuesItem';

const meta: Meta<typeof OurCoreValuesItem> = {
  title: 'Sections/OurCoreValues/OurCoreValuesItem',
  component: OurCoreValuesItem,
};

export default meta;

type Story = StoryObj<typeof OurCoreValuesItem>;

export const Default: Story = {
  args: {
    item: {
      title: 'Quality',
      description: 'Culpa nostrud commodo ea consequat aliquip reprehenderit. Veniam velit nostrud aliquip sunt.',
      icon: {
        id: 1,
        src: '/icon/advantages/ic-helmet.svg',
      },
    }
  },
};

export const DarkTheme: Story = {
  args: {
    theme: 'dark',
    item: {
      title: 'Quality',
      description: 'Culpa nostrud commodo ea consequat aliquip reprehenderit. Veniam velit nostrud aliquip sunt.',
      icon: {
        id: 1,
        src: '/icon/advantages/ic-helmet.svg',
      },
    }
  },
};