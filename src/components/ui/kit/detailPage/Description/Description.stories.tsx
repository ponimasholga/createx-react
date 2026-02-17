'use client';

import type { Meta, StoryObj } from '@storybook/react';
import { Description } from './Description';

const meta: Meta<typeof Description> = {
  title: 'ui/kit/Description',
  component: Description,
};

export default meta;

type Story = StoryObj<typeof Description>;


export const Default: Story = {
  args: {
    description: 'Phasellus varius faucibus ultrices odio in. Massa neque dictum natoque ornare rutrum malesuada et phasellus. Viverra natoque nulla cras vel nisl proin senectus. Tortor sed eleifend ante tristique felis sed urna aliquet. Suspendisse fames egestas sed duis purus diam et.'
  },
};