import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex flex-col',
    label: 'mb-2 block text-sm text-black-800',
    textArea: 'bg-black-200 py-3 px-4 border border-solid border-black-400 rounded-sm placeholder:text-black-600 w-full h-16.5',
  }
});
