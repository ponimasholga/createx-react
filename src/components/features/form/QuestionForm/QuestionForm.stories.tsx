'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { QuestionForm } from '../QuestionForm/QuestionForm';

const meta: Meta<typeof QuestionForm> = {
  title: 'features/form/QuestionForm',
  component: QuestionForm,
};

export default meta;

type Story = StoryObj<typeof QuestionForm>;

export const Default: Story = {
    args: {
      title: 'Want to know more? Ask us a question:'
    },
};
  