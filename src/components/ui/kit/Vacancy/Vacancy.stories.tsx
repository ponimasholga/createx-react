'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Vacancy } from './Vacancy';

const meta: Meta<typeof Vacancy> = {
  title: 'ui/kit/Vacancy',
  component: Vacancy,
};

export default meta;

type Story = StoryObj<typeof Vacancy>;

export const Default: Story = {
  args: {
    vacancy: {
      documentId: "1edrfslkef",
      address: 'New York',
      time: 'Full Time',
      title: 'Heavy Equipment Operator'
    }
  },
};
