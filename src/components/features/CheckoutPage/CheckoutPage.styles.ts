import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'mb-15 container gap-5',
    topPage: 'mb-6 flex items-center gap-5',
    heading: 'heading-1',
    wrap: 'flex gap-10 items-start',
    body: 'flex-grow flex flex-col gap-15',
    aside: 'w-110 flex-none shadow-[4px_4px_8px_0px_rgba(34,60,80,0.2)] bg-black-200 p-10',
    asideTop: 'flex justify-between mb-4',
    asideTitle: 'font-bold mb-5 text-2xl flex ',
    asideTotal: 'flex justify-between mb-4',
    asidePrice: 'flex justify-between mb-4 text-2xl font-bold',
    asideTitleInfo: 'text-black-600',
    block: 'shadow-[4px_4px_8px_0px_rgba(34,60,80,0.2)] bg-white block rounded-sm p-10',
    blockTitle: "font-bold mb-5 text-2xl",
    blockInfo: "text-black-600 -mt-2 mb-4",
    form: 'flex flex-col gap-4',
    list: 'flex flex-wrap gap-5',
    product: 'w-20 flex flex-col items-center',
    productCount: 'text-black-600 mt-1 text-center',
    selectPoint: 'flex items-center justify-between',
    selectPointIcon: 'flex',
    selectPointWrap: 'flex items-center gap-4',
    selectPointBody: '',
    selectPointTitle: 'font-bold mb-2',
    selectPointAddress: '',
    selectPointChange: 'rounded-[10px] bg-primary px-5 py-2 text-white cursor-pointer'
  }
});