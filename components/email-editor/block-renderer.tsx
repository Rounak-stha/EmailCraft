'use client';

import type { Block } from '@/lib/email-editor/types';
import { ParagraphBlock } from './blocks/paragraph-block';
import { HeadingBlock } from './blocks/heading-block';
import { ButtonBlock } from './blocks/button-block';
import { ImageBlock } from './blocks/image-block';
import { DividerBlock } from './blocks/divider-block';
import { ColumnsBlock } from './blocks/columns-block';

interface BlockRendererProps {
  block: Block;
  onSlashCommand: () => void;
}

export function BlockRenderer({ block, onSlashCommand }: BlockRendererProps) {
  switch (block.type) {
    case 'paragraph':
      return <ParagraphBlock block={block} onSlashCommand={onSlashCommand} />;
    case 'heading1':
    case 'heading2':
    case 'heading3':
      return <HeadingBlock block={block} onSlashCommand={onSlashCommand} />;
    case 'button':
      return <ButtonBlock block={block} />;
    case 'image':
      return <ImageBlock block={block} />;
    case 'divider':
      return <DividerBlock block={block} />;
    case 'columns2':
    case 'columns3':
      return <ColumnsBlock block={block} onSlashCommand={() => {}} />;
    default:
      return null;
  }
}
