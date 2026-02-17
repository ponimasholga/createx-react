import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pb-30',
    wrap: 'container',
    heading: 'heading-s mt-8 flex gap-4 max-sm:flex-col sm:mt-10 sm:flex-row sm:gap-6 md:mt-15',
    list: 'grid grid-cols-[52%_1fr] gap-7.5',
    item: '',
    rightColumn: 'grid grid-rows-2 gap-4',
    itemThree: '',
    title: 'heading-2 mb-15',
    info: 'flex justify-center items-center mt-21 gap-5 flex-col',
    infoText: 'text-[28px] font-bold',
  }
});
