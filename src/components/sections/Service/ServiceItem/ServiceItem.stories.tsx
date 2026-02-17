'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { ServiceItem } from './ServiceItem';

const meta: Meta<typeof ServiceItem> = {
  title: 'Sections/Service/ServiceItem',
  component: ServiceItem,
};

export default meta;

type Story = StoryObj<typeof ServiceItem>;

export const Default: Story = {
  args: {
    item: {
      title: 'Quality',
    }
  },
};
