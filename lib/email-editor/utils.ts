import type { Block, BlockType } from './types';

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function createBlock(type: BlockType): Block {
  const id = generateId();
  const defaultStyles = { paddingTop: 8, paddingBottom: 8 };

  switch (type) {
    case 'paragraph':
      return { id, type: 'paragraph', content: '', styles: defaultStyles };
    case 'heading1':
      return {
        id,
        type: 'heading1',
        content: '',
        styles: { paddingTop: 16, paddingBottom: 8 },
      };
    case 'heading2':
      return {
        id,
        type: 'heading2',
        content: '',
        styles: { paddingTop: 12, paddingBottom: 8 },
      };
    case 'heading3':
      return {
        id,
        type: 'heading3',
        content: '',
        styles: { paddingTop: 8, paddingBottom: 8 },
      };
    case 'image':
      return {
        id,
        type: 'image',
        src: '',
        alt: '',
        styles: { paddingTop: 16, paddingBottom: 16 },
        borderRadius: 8,
      };
    case 'button':
      return {
        id,
        type: 'button',
        text: 'Click here',
        url: '#',
        variant: 'primary',
        styles: { paddingTop: 16, paddingBottom: 16 },
        borderRadius: 8,
      };
    case 'divider':
      return {
        id,
        type: 'divider',
        style: 'solid',
        styles: { paddingTop: 16, paddingBottom: 16 },
      };
    case 'columns2':
      return {
        id,
        type: 'columns2',
        columns: [
          { id: generateId(), blocks: [] },
          { id: generateId(), blocks: [] },
        ],
        styles: defaultStyles,
      };
    case 'columns3':
      return {
        id,
        type: 'columns3',
        columns: [
          { id: generateId(), blocks: [] },
          { id: generateId(), blocks: [] },
          { id: generateId(), blocks: [] },
        ],
        styles: defaultStyles,
      };
    default:
      return { id, type: 'paragraph', content: '', styles: defaultStyles };
  }
}

export const blockTypeLabels: Record<BlockType, string> = {
  paragraph: 'Paragraph',
  heading1: 'Heading 1',
  heading2: 'Heading 2',
  heading3: 'Heading 3',
  image: 'Image',
  button: 'Button',
  divider: 'Divider',
  columns2: '2 Columns',
  columns3: '3 Columns',
};

export const blockTypeIcons: Record<BlockType, string> = {
  paragraph: 'T',
  heading1: 'H1',
  heading2: 'H2',
  heading3: 'H3',
  image: '🖼',
  button: '▢',
  divider: '―',
  columns2: '▐▌',
  columns3: '▐▐▌',
};
