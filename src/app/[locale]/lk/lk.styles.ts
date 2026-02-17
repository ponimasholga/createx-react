import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pt-40 pb-40 container',
    wrap: 'flex',
    sidebar: 'w-90 flex-none',
    main: 'flex flex-grow pl-8',
    heading: 'heading-1 mb-10'
  }
});
