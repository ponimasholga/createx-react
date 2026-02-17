'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { NewsletterForm } from '../NewsletterForm/NewsletterForm';

const meta: Meta<typeof NewsletterForm> = {
  title: 'features/form/NewsletterForm',
  component: NewsletterForm,
};

export default meta;

type Story = StoryObj<typeof NewsletterForm>;

export const Default: Story = {
    args: {
    },
};
  