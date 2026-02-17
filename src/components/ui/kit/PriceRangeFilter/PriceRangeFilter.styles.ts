import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    base: 'p-4 border rounded-lg bg-gray-50',
    wrap: 'mb-4 space-y-2',
    line: 'w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-600',
    body: 'flex items-center gap-2 mb-3',
    separator: 'px-2 text-gray-500 font-mono',
    input: 'flex-1 p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-primary w-20',
    text: 'text-xs text-gray-600 font-mono'
  }
});
