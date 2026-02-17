import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: '',
    section: 'flex items-start justify-center',
    body: '',
    textWrap: 'flex items-start gap-7.5',
    text: 'text-black-900 font-bold leading-[1.5] text-xl flex flex-col gap-4',
    textBody: '',
    main: '',
    authorInfo: 'flex items-center justify-between mt-12.75',
    authorInfoMain: '',
    name: 'font-bold',
    post: 'mt-1 text-sm text-black-700',
    signature: 'h-auto w-25',
    avatar: 'w-131.25 mt-30 -mr-10'
  },
  variants: {
    variant: {
      small: {
        main: ''
      },
      large: {
        main: 'w-184 shadow-[4px_4px_8px_0px_rgba(34,60,80,0.2)] bg-white pt-20 pl-20 pb-20 pr-25 rounded-sm'
      }
    }
  }
});
