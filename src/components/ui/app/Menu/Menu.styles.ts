import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex',
    link: 'font-medium transition-all duration-200',
  },
  variants: {
    direction: {
      horizontal: {
        base: 'flex-row items-center',
        link: 'relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:transition-all after:duration-200 hover:after:w-full',
      },
      vertical: {
        base: 'flex-col',
        link: 'py-3 px-4 rounded-lg hover:bg-gray-50',
      }
    },
    active: {
      true: {},
      false: {},
    }
  },
  compoundVariants: [
    {
      direction: 'horizontal',
      active: true,
      class: {
        link: 'text-primary after:w-full after:bg-primary font-semibold',
      }
    },
    {
      direction: 'horizontal',
      active: false,
      class: {
        link: 'text-gray-700 hover:text-primary after:bg-primary',
      }
    },
    {
      direction: 'vertical',
      active: true,
      class: {
        link: 'bg-blue-50 text-primary font-semibold hover:bg-blue-100',
      }
    },
    {
      direction: 'vertical',
      active: false,
      class: {
        link: 'text-gray-700 hover:text-primary hover:bg-gray-50',
      }
    }
  ],
  defaultVariants: {
    direction: 'horizontal',
    active: false,
  }
});
