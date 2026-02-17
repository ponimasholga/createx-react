import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pt-30 pb-45 ',
    title: 'heading-2 text-center mb-15',
    wrap: 'container',
    list: 'flex justify-center items-start gap-12',
    item: 'w-37',
    itemTitle: 'text-sm text-center',
    itemNumberWrap: 'w-37 h-37 flex items-center justify-center mb-5 relative',
    itemNumber: 'flex items-center justify-center text-[32px] gap-1 font-bold',
    itemNumberLineStatic: 'border-6 rounded-full w-37 h-37 absolute top-0 z-1',
  }
});
