'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Comments } from './Comments';

const meta: Meta<typeof Comments> = {
  title: 'features/Comments',
  component: Comments,
};

export default meta;

type Story = StoryObj<typeof Comments>;

export const Default: Story = {
    args: {
      items: [
        {
          id: 1,
          name: 'Devon Lane',
          date: 'July 15, 2020',
          message: 'Phasellus varius faucibus ultrices odio in. Massa neque dictum natoque ornare rutrum malesuada et phasellus. Viverra natoque nulla cras vel nisl proin senectus. Tortor sed eleifend ante tristique felis sed urna aliquet. Suspendisse fames egestas sed duis purus diam et.'
        },
        {
          id: 2,
          name: 'Devon Lane',
          date: 'July 15, 2020',
          message: 'Phasellus varius faucibus ultrices odio in. Massa neque dictum natoque ornare rutrum malesuada et phasellus. Viverra natoque nulla cras vel nisl proin senectus. Tortor sed eleifend ante tristique felis sed urna aliquet. Suspendisse fames egestas sed duis purus diam et.'
    
        },
        {
          id: 3,
          name: 'Devon Lane',
          date: 'July 15, 2020',
          message: 'Phasellus varius faucibus ultrices odio in. Massa neque dictum natoque ornare rutrum malesuada et phasellus. Viverra natoque nulla cras vel nisl proin senectus. Tortor sed eleifend ante tristique felis sed urna aliquet. Suspendisse fames egestas sed duis purus diam et.'
        },
        {
          id: 4,
          name: 'Devon Lane',
          date: 'July 15, 2020',
          message: 'Phasellus varius faucibus ultrices odio in. Massa neque dictum natoque ornare rutrum malesuada et phasellus. Viverra natoque nulla cras vel nisl proin senectus. Tortor sed eleifend ante tristique felis sed urna aliquet. Suspendisse fames egestas sed duis purus diam et.'
        },
      ]
    },
};
  