import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'fixed top-18 z-50 right-0 left-0 shadow-md transform transition-all duration-300 ease-in-out',
  },
  variants: {
    isOpen: {
      true: {
        base: 'translate-y-0 opacity-100',
      },
      false: {
        base: '-translate-y-46 opacity-0 pointer-events-none',
      }
    }
  },
  defaultVariants:{
    isOpen: false
  }
});
