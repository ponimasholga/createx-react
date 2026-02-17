import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'container flex items-center justify-center gap-4 pb-20',
    itemBtn: 'cursor-pointer',
    item: 'cursor-pointer font-bold'
  },
  variants: {
    current: {
      true: {
        item: 'text-primary',
      },
      false: {
        item: '',
      },
    },
  },
});
