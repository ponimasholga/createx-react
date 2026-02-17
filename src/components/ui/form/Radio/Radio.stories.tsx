'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Radio } from './Radio';

const meta: Meta<typeof Radio> = {
  title: 'UI/Radio',
  component: Radio,
  tags: ['autodocs'],
  argTypes: {
  },
};

export default meta;

type Story = StoryObj<typeof Radio>;

export const Primary: Story = {
  args: {
    label: 'I agree to receive communications from Createx Construction Bureau.'
  },
};