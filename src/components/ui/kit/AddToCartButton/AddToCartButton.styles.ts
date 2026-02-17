import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex gap-2 items-center justify-between',
    quantityWrap: 'flex items-center gap-3',
    linkInCart: 'w-12 h-12 flex-none flex items-center justify-center bg-black rounded-sm bg-primary',
    icon: 'w-5 h-5 text-white'
  }
});
