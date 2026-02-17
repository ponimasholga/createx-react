'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { SuccessMessage } from './SuccessMessage';

const meta: Meta<typeof SuccessMessage> = {
  title: 'ui/form/SuccessMessage',
  component: SuccessMessage,
  tags: ['autodocs'],
  argTypes: {
  },
};

export default meta;

type Story = StoryObj<typeof SuccessMessage>;

export const Primary: Story = {
  args: {
    title: 'Ваше сообщение успешно отправлено',
    message: 'Администратор свяжится с Вами'
  },
};