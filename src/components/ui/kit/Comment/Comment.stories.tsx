'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Comment } from './Comment';

const meta: Meta<typeof Comment> = {
  title: 'ui/kit/Comment',
  component: Comment,
};

export default meta;

type Story = StoryObj<typeof Comment>;


export const Default: Story = {
  args: {
    item: {
      name: 'Devon Lane',
      date: 'July 15, 2020',
      message: 'Phasellus varius faucibus ultrices odio in. Massa neque dictum natoque ornare rutrum malesuada et phasellus. Viverra natoque nulla cras vel nisl proin senectus. Tortor sed eleifend ante tristique felis sed urna aliquet. Suspendisse fames egestas sed duis purus diam et.'
    }
  },
};