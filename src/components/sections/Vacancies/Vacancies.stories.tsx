'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Vacancies } from './Vacancies';

const meta: Meta<typeof Vacancies> = {
  title: 'sections/Vacancies',
  component: Vacancies,
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;

type Story = StoryObj<typeof Vacancies>;


export const Default: Story = {
  args: {
    vacancies: [
      {
        documentId: '1defrfg',
        address: 'New York',
        time: 'Full Time',
        title: 'Heavy Equipment Operator'
      },
      {
        documentId: '1defrfgs',
        address: 'New York',
        time: 'Full Time',
        title: 'Heavy Equipment Operator'
      }
    ]
  },
};