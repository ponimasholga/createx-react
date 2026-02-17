'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { How } from './How';

const meta: Meta<typeof How> = {
  title: 'Sections/How',
  component: How,
    parameters: {
    layout: 'fullscreen'
  }
};

export default meta;

type Story = StoryObj<typeof How>;

export const Default: Story = {
  args: {
    items: [
      {
        title: 'Work Estimate',
        description: 'Culpa nostrud commodo ea consequat aliquip reprehenderit.',
      },
      {
        title: 'Contract',
        description: 'Laoreet ultrices curabitur luctus quisque consequat. Leo lorem velit imperdiet auctor et tempor.',
      },
      {
        title: 'New York, USA',
        description: '8502 Preston Rd. Inglewood, New York 98380',
      },
      {
        title: 'Construction Work',
        description: 'Adipisicing esse aliqua aliquip qui amet. Aute eiusmod dolore dolore et ad et veniam ad deserunt.',
      }
    ]
  },
};
  