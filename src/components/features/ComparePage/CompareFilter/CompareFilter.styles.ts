import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex gap-3 mb-5',
    count: 'text-primary ml-2',
    item: 'px-4 py-3 rounded-sm cursor-pointer transition-all hover:bg-primary hover:text-white shadow-lg'
  },
  variants: {
    active: {
      true: {
        item: 'bg-primary text-white',
        count: 'text-white'
      }
    }
  },
  defaultVariants: {
    active: false
  }
});