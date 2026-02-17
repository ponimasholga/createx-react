import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pt-30 pb-30 ',
    wrap: 'container',
    title: 'heading-2 text-left mb-15',
    description: 'description-text',
    list: 'flex justify-between',
    item: 'w-71.25',
    itemTitle: 'text-xl font-bold',
    itemText: 'text-black-700',
    itemNumber: 'text-black-400  text-[46px]  font-bold w-21 h-21 flex items-center justify-center rounded-full bg-transparent mb-1 -ml-4.5'
  }
});
