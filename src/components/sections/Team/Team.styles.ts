import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pb-20',
    wrap: 'container',
    heading: 'heading-s mt-8 flex gap-4 max-sm:flex-col sm:mt-10 sm:flex-row sm:gap-6 md:mt-15',
    title: 'heading-2',
    info: 'flex justify-center',
    description: 'description-text',
    infoText: 'text-black-900 text-lg',
    infoTextLink: 'text-primary ml-1 underline'
  }
});
