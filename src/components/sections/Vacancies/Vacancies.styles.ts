import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'pt-30',
    wrap: 'container flex justify-between',
    vacancies: 'flex flex-col gap-6 w-[705px]',
    info: 'w-97.5 mb-6',
    title: 'heading-3',
    infoText: 'text-lg mb-6',
    infoBtn: 'flex flex-col gap-2'
  },
});
