import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'bg-black-200 pt-38 pb-30',
    page: 'container ',
    body: 'grid grid-cols-2 mt-10 mb-10',
    сharacteristics: 'pl-5',
    сharacteristicsTitle: 'heading-3 mb-5',
    сharacteristicsList: 'flex gap-2 flex-col w-full',
    сharacteristicsItem: 'flex w-full justify-between relative before:border-gray-300 before:content-[&quot;&quot;] before:flex-1 before:border-b before:border-dashed  before:block before:bottom-1 before:left-0 before:right-0 before:absolute',
    сharacteristicsName: 'pr-1 block font-bold w-[200px] relative',
    сharacteristicsValue: '',
    сharacteristicsBack: 'bg-black-200 relative z-2 ',
    сharacteristicsUnit: 'pl-1',
    description: 'mb-4',
    layout: 'mt-13',
    layoutWrap: 'flex gap-5 justify-center',
    layoutTitle: 'heading-3 mb-8 text-center',
    layoutItem: 'w-[600px] flex flex-col items-center',
    layoutItemLabel: 'text-lg mb-4 text-center'
  },
});
