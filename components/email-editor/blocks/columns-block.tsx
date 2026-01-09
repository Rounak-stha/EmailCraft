'use client';

import { useEditor } from '@/lib/email-editor/editor-context';
import type { Columns2Block, Columns3Block, Block } from '@/lib/email-editor/types';
import { BlockWrapper } from '../block-wrapper';
import { BlockRenderer } from '../block-renderer';
import { Plus } from 'lucide-react';

interface ColumnsBlockProps {
  block: Columns2Block | Columns3Block;
  onSlashCommand: (columnId: string) => void;
}

export function ColumnsBlock({ block, onSlashCommand }: ColumnsBlockProps) {
  const { state, dispatch } = useEditor();
  const columnCount = block.type === 'columns2' ? 2 : 3;

  const handleAddBlockToColumn = (columnIndex: number) => {
    const newBlock: Block = {
      id: Math.random().toString(36).substring(2, 11),
      type: 'paragraph',
      content: '',
    };

    const updatedColumns = [...block.columns];
    updatedColumns[columnIndex] = {
      ...updatedColumns[columnIndex],
      blocks: [...updatedColumns[columnIndex].blocks, newBlock],
    };

    dispatch({
      type: 'UPDATE_BLOCK',
      payload: { id: block.id, updates: { columns: updatedColumns } },
    });
  };

  return (
    <BlockWrapper blockId={block.id}>
      <div
        className="grid gap-4 py-2 px-2"
        style={{ gridTemplateColumns: `repeat(${columnCount}, 1fr)` }}
      >
        {block.columns.map((column, index) => (
          <div
            key={column.id}
            className="min-h-[80px] border border-dashed border-muted-foreground/25 rounded-lg p-2"
          >
            {column.blocks.length > 0 ? (
              <div className="space-y-2">
                {column.blocks.map((childBlock) => (
                  <BlockRenderer
                    key={childBlock.id}
                    block={childBlock}
                    onSlashCommand={() => onSlashCommand(column.id)}
                  />
                ))}
              </div>
            ) : (
              <button
                onClick={() => handleAddBlockToColumn(index)}
                className="w-full h-full min-h-[60px] flex flex-col items-center justify-center text-muted-foreground/50 hover:text-muted-foreground hover:bg-muted/30 rounded transition-colors"
              >
                <Plus className="h-5 w-5 mb-1" />
                <span className="text-xs">Add block</span>
              </button>
            )}
          </div>
        ))}
      </div>
    </BlockWrapper>
  );
}
