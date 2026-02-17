import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: '',
    wrap: 'flex relative',
    title: 'text-white text-2xl font-bold mb-6',
    info: 'text-white opacity-60 mt-4 text-xs',
    warning: 'mt-4 p-3 rounded-md text-sm border'
  },
  variants: {
    success: {
      true: {
        warning: [
          'bg-green-50 text-green-800 border-green-200',
        ],
      },
      false: {
        warning: 'bg-red-50 text-red-800 border-red-200',
      }
    },
  },
  defaultVariants: {
    success: false,
  }
});
