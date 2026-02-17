export interface BaseContentBlock {
  __component: string;
  id: number;
}

export interface TextBlock extends BaseContentBlock {
  __component: 'content.text';
  content: string;
}

export interface ListBlock extends BaseContentBlock {
  __component: 'content.list'; 
  list_type: 'ordered' | 'unordered';
  items: Array<{
    id: number;
    content: string;
  }>;
  title?: string;
}

export interface QuoteBlock extends BaseContentBlock {
  __component: 'content.quote';
  text: string;
  name?: string;
  post?: string;
}

export type ContentBlock = TextBlock | ListBlock | QuoteBlock;