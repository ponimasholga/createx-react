import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pb-5 pt-5 fixed top-0 left-0 right-0 z-50 transition-all duration-300',
    wrap: 'container flex',
  },
  variants: {
    state: {
      home: 'bg-white', 
      scrolled: 'bg-white shadow-md',
      default: 'bg-transparent'
    }
  },
  defaultVariants: {
    state: 'default'
  }
});