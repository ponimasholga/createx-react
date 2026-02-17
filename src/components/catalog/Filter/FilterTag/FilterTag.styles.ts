import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'max-w-[320px] relative',
    item: 'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary text-white border border-primary',
    close: 'ml-2'
  }
});