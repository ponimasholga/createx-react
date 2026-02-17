'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { FilterProjects } from '../FilterProjects/FilterProjects';

const meta: Meta<typeof FilterProjects> = {
  title: 'features/FilterProjects',
  component: FilterProjects,
};

export default meta;

type Story = StoryObj<typeof FilterProjects>;

export const Default: Story = {
  args: {
    filterItems: [  
      {
        id: 1,
        label: 'All News'
      },
      {
        id: 2,
        label: 'Construction'
      },
      {
        id: 3,
        label: 'Project Development'
      },
      {
        id: 4,
        label: 'Interior Design'
      },
      {
        id: 5,
        label: 'Repairs'
      }
    ]

  },
};
  