import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'container bg-white shadow-[4px_4px_8px_0px_rgba(34,60,80,0.2)] rounded-sm py-12 px-15 relative z-3 relative',
    form: 'flex gap-6 items-end',
    title: 'heading-3 text-center mb-8',
    fieldText: 'w-[414px] flex-none',
    fieldBtn: 'flex-none',
    field: 'w-[260px]',
    errorMessage: ''
  }
});
