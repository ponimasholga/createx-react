'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { SelectCustom } from './SelectCustom';

const meta: Meta<typeof SelectCustom> = {
  title: 'UI/SelectCustom',
  component: SelectCustom,
  tags: ['autodocs'],
  argTypes: {
  },
};

export default meta;

type Story = StoryObj<typeof SelectCustom>;

export const Primary: Story = {
  args: {
    label: 'Ваше имя'
  },
};