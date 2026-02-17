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
    separator: 'relative flex justify-center mt-8 before:w-full before:h-[1px] before:left-0 before:right-0 before:bg-black-900 before:opacity-60 before:absolute before:z-3',
    separatorText: 'text-sm px-2 py-2 z-6 block bg-white -mt-5',
    linkList: 'flex gap-2',
    error: 'text-red',
    uploadFile: 'mb-4',
    uploadFileLabel: 'block text-sm font-medium text-gray-700 mb-2',
    uploadFileInput: 'block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white cursor-pointer',
    uploadFileInfo: 'text-xs text-gray-500 mt-1',
  }
});
