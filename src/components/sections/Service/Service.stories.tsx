'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Service } from './Service';

const meta: Meta<typeof Service> = {
  title: 'Sections/Service',
  component: Service,
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;

type Story = StoryObj<typeof Service>;
Service
export const Default: Story = {
    args: {
      items: [
        {
          title: 'Construction',
        },
        {
          title: 'Project Development',
        },
        {
          title: 'Interior Design',
        },
        {
          title: 'Repairs',
        }
      ]
     },
};
  