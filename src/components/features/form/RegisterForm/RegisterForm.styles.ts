import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: ' ',
    form: 'flex flex-col gap-5',
    wrap: 'container',
    title: 'heading-3',
    body: 'flex flex-col gap-5',
    section: 'flex gap-7.5',
    col: 'w-[50%] flex flex-col gap-6',
    radioList: 'flex justify-between',
    radioBlock: '',
    radioBlockTitle: 'mb-5',
    linkList: 'flex gap-2',
    error: 'text-red',
    message: '',
    messageSuccess: '',
    messageError: '',
    passwordSection: '',
    passwordRequirements: '',
    requirement: '',
    requirementMet: '',
    links: 'flex gap-2 mt-5 mb-5 justify-center',
    linkText: 'font-bold ',
    link: 'text-primary font-bold',
  }
});
