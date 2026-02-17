import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'w-full',
    head: 'flex border-b-1 border-black-400',
    headItem: 'pb-2 grow-1 text-center relative before:absolute before:-bottom-[1px] before:left-0 before:right-0 before:h-[3px] before:bg-primary before:transition',
    body: 'p-6',
    block: '',
  },
  variants: {
    active: {
      true: {
        headItem: 'before:opacity-100',
        block: 'block'
      },
      false: {
        headItem: 'before:opacity-0',
        block: 'hidden'
      }
    }
  },
  defaultVariants:{
    active: false
  }
});
