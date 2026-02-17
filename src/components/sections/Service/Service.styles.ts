import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'bg-black-200 pt-53 pb-20',
    wrap: 'container',
    heading: 'heading-s mt-8 flex gap-4 max-sm:flex-col sm:mt-10 sm:flex-row sm:gap-6 md:mt-15',
    list: 'flex justify-between',
    title: 'heading-2',
    description: 'description-text',
    info: 'flex justify-center mt-21 gap-8',
    infoText: 'text-[28px] font-bold',
  }
});
