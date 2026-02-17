'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { CommentForm } from '../CommentForm/CommentForm';

const meta: Meta<typeof CommentForm> = {
  title: 'features/form/CommentForm',
  component: CommentForm,
};

export default meta;

type Story = StoryObj<typeof CommentForm>;

export const Default: Story = {
    args: {
    },
};
  