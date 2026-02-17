'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { FilterButtons } from './FilterButtons';

const meta: Meta<typeof FilterButtons> = {
  title: 'ui/kit/FilterButtons',
  component: FilterButtons,
};

export default meta;

type Story = StoryObj<typeof FilterButtons>;


export const Default: Story = {
  args: {
    items: [  
      {
        label: 'All News'
      },
      {
        label: 'Construction'
      },
      {
        label: 'Project Development'
      },
      {
        label: 'Interior Design'
      },
      {
        label: 'Repairs'
      }
    ]
  },
};