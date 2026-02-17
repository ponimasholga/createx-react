import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex gap-2 ml-4',
    link: 'cursor-pointer'
  },
  variants: {
    active: {
      true: {
        link: 'text-primary',
      },
      false: {
        base: 'text-black',
      }
    }
  },
  defaultVariants:{
    active: false
  }
});
