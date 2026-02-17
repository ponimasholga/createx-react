import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pt-38 bg-black-200 pb-39.5',
    wrap: 'container',
    heading: 'heading-1',
    info: 'flex mt-12 gap-6',
    infoItem: 'text-sm relative text-black-700 before:absolute before:h-3 before:w-[1px] before:bg-black-700 before:-right-3 before:top-1 last:before:hidden flex items-center gap-1',
    category: 'text-primary font-bold'
  }
});
