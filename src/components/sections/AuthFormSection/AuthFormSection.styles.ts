// components/features/form/AuthFormSection/AuthFormSection.styles.ts
import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'relative pt-40 pb-20',
    wrap: 'container flex z-3 relative',
    back: 'absolute object-cover w-full h-full top-0 scale-x-[-1]',
    wrapForm: 'shadow-[4px_4px_8px_0px_rgba(34,60,80,0.2)] bg-white block rounded-sm w-150 p-10 relative min-h-100',
    title: 'heading-3 mt-0 mb-3 text-left',
    description: 'description text-black-700 mb-5',
    formContainer: 'relative w-full',
  }
});