'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Cart } from './Cart';

const meta: Meta<typeof Cart> = {
  title: 'features/Cart',
  component: Cart,
};

export default meta;

type Story = StoryObj<typeof Cart>;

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
  