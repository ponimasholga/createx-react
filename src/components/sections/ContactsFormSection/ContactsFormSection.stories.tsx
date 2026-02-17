'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { ContactsFormSection } from './ContactsFormSection';

const meta: Meta<typeof ContactsFormSection> = {
  title: 'sections/ContactsFormSection',
  component: ContactsFormSection,
};

export default meta;

type Story = StoryObj<typeof ContactsFormSection>;

export const Default: Story = {
  args: {
  },
};
