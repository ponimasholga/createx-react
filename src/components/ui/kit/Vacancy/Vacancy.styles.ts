import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'py-8 px-10 shadow-[4px_4px_8px_0px_rgba(34,60,80,0.2)] rounded-sm flex items-center justify-between',
    info: 'flex items-center mt-2 gap-3',
    infoItem: 'flex items-center text-black-700',
    main: '',
    title: 'text-xl font-bold mt-2 rounded-sm',
    separator: 'h-3 w-[1px] bg-black-700',
    icon: 'mr-2 flex items-center justify-center'
  },
});
