import { ListBlockRenderer } from '@/components/features/ContentBlocks/ListBlockRenderer/ListBlockRenderer';
import { TextBlockRenderer } from '@/components/features/ContentBlocks/TextBlockRenderer/TextBlockRenderer';
import { BaseContentBlock, ListBlock, TextBlock, QuoteBlock } from '@/types/content-blocks';


interface ContentBlocksRendererProps {
  blocks: BaseContentBlock[];
}

export const ContentBlocksRenderer: React.FC<ContentBlocksRendererProps> = ({ blocks }) => {
  if (!blocks || blocks.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      {blocks.map((block) => {
        switch (block.__component) {
          case 'content.text':
            return <TextBlockRenderer key={block.id} block={block as TextBlock} />;
          
          case 'content.list': // Меняем на content.list
            return <ListBlockRenderer key={block.id} block={block as ListBlock} />;
          
          default:
            console.warn(`Unknown block type: ${block.__component}`);
            return null;
        }
      })}
    </div>
  );
};