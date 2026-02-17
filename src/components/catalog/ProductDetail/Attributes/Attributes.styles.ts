import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'flex flex-col gap-3',
    item: 'flex',
    attributeBack: 'bg-white relative z-2 pr-1',
    unit: 'font-normal pl-1',
    value: 'bg-white relative z-2 pl-1',
    attribute: 'block font-bold w-[200px] relative before:block before:bottom-1 before:left-0 before:right-0 before:absolute before:flex-1 before:border-b before:border-dashed before:border-gray-300 before:content-[""]'
  },
});