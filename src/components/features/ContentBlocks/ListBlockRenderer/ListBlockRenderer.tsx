import { ListBlock } from '@/types/content-blocks';
import { List } from '@/components/ui/kit/content/List/List'

interface ListBlockRendererProps {
  block: ListBlock;
}

export const ListBlockRenderer: React.FC<ListBlockRendererProps> = ({ block }) => {
  
  const listData = {
    title: block.title,
    items: block.items
  };

  return (
    <List
      item={listData}
    />
  );
};