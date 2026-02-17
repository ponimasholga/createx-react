import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'mt-5',
    category: '',
    categoryTitle: '',
    table: '',
    row: 'py-3 flex gap-4',
    specName: 'text-[15px] font-normal tracking-[0.2px] leading-[18px] sticky left-0',
    specNameBlock: '',
    differenceBadge: '',
    specValue: 'w-[200px]',
    item: 'py-3 rounded-sm cursor-pointer transition-all'
  },
  variants: {
    active: {
      true: {
        item: 'bg-primary text-white'
      }
    }
  },
  defaultVariants: {
    active: false
  }
});