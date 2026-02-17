import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex items-start relative',
    label: 'text-sm text-black-800',
    checkbox: 'absolute top-0.5 w-4 h-4 opacity-0',
    customRadio: 'w-4 h-4 rounded-full border-2 flex items-center justify-center mr-3 flex-none mt-0.5 pointer',
    customRadioIcon: 'w-2 h-2 bg-primary rounded'
  },
  variants: {
    checked: {
      true: {
        customRadio: 'border-primary',
      },
      false: {
        customRadio: 'border-black-500',
      },
    },
  },
});
