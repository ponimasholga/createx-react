import { TextBlock } from '@/types/content-blocks';

interface TextBlockRendererProps {
  block: TextBlock;
}

export const TextBlockRenderer: React.FC<TextBlockRendererProps> = ({ block }) => {
  return (
    <div 
      className="my-4 prose prose-lg max-w-none"
      dangerouslySetInnerHTML={{ __html: block.content }}
    />
  );
};