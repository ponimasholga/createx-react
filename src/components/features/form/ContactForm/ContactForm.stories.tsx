'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { ContactForm } from '../ContactForm/ContactForm';

const meta: Meta<typeof ContactForm> = {
  title: 'features/form/ContactForm',
  component: ContactForm,
};

export default meta;

type Story = StoryObj<typeof ContactForm>;

export const Default: Story = {
    args: {
    },
};
  