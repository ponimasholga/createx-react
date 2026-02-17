import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: ['h-[64px] flex flex-col'],
    info: 'mb-1 gap-3 flex',
    oldPrice: 'old-price text-gray-500 line-through text-lg',
    discountPercent: 'bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold',
    currentPrice: 'current-price font-bold text-2xl'
  },
  variants: {
    view: {
      start: {
        base: 'items-start',
        info: 'justify-start'
      },
      end: {
        base: 'justify-end items-end',
        info: 'justify-end'
      }
    }
  }
});
