import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: ' ',
    form: ' ',
    wrap: 'container',
    title: 'heading-3',
    body: 'flex flex-col gap-5',
    section: 'flex gap-7.5',
    col: 'w-[50%] flex flex-col gap-6',
    radioList: 'flex justify-between',
    radioBlock: '',
    radioBlockTitle: 'mb-5',
    customRadio: 'w-4 h-4 rounded-full border-2 flex items-center justify-center flex-none ',
    customRadioIcon: 'w-2 h-2 bg-primary rounded',
    customRadioItem: 'inline-flex gap-2 items-center cursor-pointer'
  },
  variants: {
    checked: {
      true: {
        customRadio: 'border-primary',
      },
      false: {
        customRadio: 'border-black-500',
      },
    },
  },
});
