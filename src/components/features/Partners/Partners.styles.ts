import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pb-45 container',
    wrap: 'container',
    heading: 'heading-2',
    list: 'flex justify-between flex-wrap ',
    logoWrap: 'w-[calc(100%/6)]',
    description: 'description-text',
    logo: ''
  }
});
