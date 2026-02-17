import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pt-20 pb-20',
    wrap: 'container',
    image: '',
    section: 'flex justify-between',
    wrapForm: 'w-150 flex-none',
    title: 'heading-2 mt-0 mb-6',
    description: 'description text-center text-black-700 mb-15'
  }
});
