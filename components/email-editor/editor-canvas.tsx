'use client';

import type React from 'react';
import { useState, useRef, useCallback } from 'react';
import { Plus, Type } from 'lucide-react';
import { useEditor } from '@/lib/email-editor/editor-context';
import { BlockRenderer } from './block-renderer';
import { SlashCommandMenu } from './slash-command-menu';
import { cn } from '@/lib/utils';

export function EditorCanvas() {
  const { state, dispatch } = useEditor();
  const [showSlashMenu, setShowSlashMenu] = useState(false);
  const [slashMenuPosition, setSlashMenuPosition] = useState({ x: 0, y: 0 });
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [dropTargetIndex, setDropTargetIndex] = useState<number | null>(null);
  const [isHoveringCanvas, setIsHoveringCanvas] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleSlashCommand = (blockId: string) => {
    setActiveBlockId(blockId);
    const blockElement = document.querySelector(`[data-block-id="${blockId}"]`);
    if (blockElement) {
      const rect = blockElement.getBoundingClientRect();
      setSlashMenuPosition({ x: rect.left, y: rect.bottom + 8 });
    }
    setShowSlashMenu(true);
  };

  const handleSelectBlockType = (type: string) => {
    dispatch({
      type: 'INSERT_BLOCK_AT_CURSOR',
      payload: { type: type as any, afterBlockId: activeBlockId || undefined },
    });
    setShowSlashMenu(false);
    setActiveBlockId(null);
  };

  const handleDragOver = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const midpoint = rect.top + rect.height / 2;
    const newDropTarget = e.clientY < midpoint ? index : index + 1;

    setDropTargetIndex((prev) => (prev !== newDropTarget ? newDropTarget : prev));
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (!canvasRef.current?.contains(relatedTarget)) {
      setDropTargetIndex(null);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const draggedBlockId = e.dataTransfer.getData('text/plain');
      const fromIndex = state.document.blocks.findIndex((b) => b.id === draggedBlockId);

      if (fromIndex !== -1 && dropTargetIndex !== null) {
        let toIndex = dropTargetIndex;
        if (fromIndex < toIndex) {
          toIndex -= 1;
        }

        if (fromIndex !== toIndex) {
          dispatch({
            type: 'MOVE_BLOCK',
            payload: { fromIndex, toIndex },
          });
        }
      }
      setDropTargetIndex(null);
    },
    [state.document.blocks, dropTargetIndex, dispatch],
  );

  const handleDropAtEnd = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const draggedBlockId = e.dataTransfer.getData('text/plain');
      const fromIndex = state.document.blocks.findIndex((b) => b.id === draggedBlockId);
      const toIndex = state.document.blocks.length - 1;

      if (fromIndex !== -1 && fromIndex !== toIndex) {
        dispatch({
          type: 'MOVE_BLOCK',
          payload: { fromIndex, toIndex },
        });
      }
      setDropTargetIndex(null);
    },
    [state.document.blocks, dispatch],
  );

  const handleAddBlock = () => {
    dispatch({
      type: 'INSERT_BLOCK_AT_CURSOR',
      payload: { type: 'paragraph' },
    });
  };

  const DropIndicator = () => (
    <div className="relative h-1 mx-4 my-0.5">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 bg-[var(--editor-highlight)] rounded-full" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-[var(--editor-highlight)] rounded-full -ml-1" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-[var(--editor-highlight)] rounded-full -mr-1" />
    </div>
  );

  return (
    <div className="flex-1 overflow-auto">
      <div className="min-h-full flex justify-center py-12 px-6">
        <div
          ref={canvasRef}
          className={cn(
            'w-full max-w-[640px] bg-[var(--editor-canvas)] rounded-lg min-h-[calc(100vh-200px)]',
            'border border-[var(--editor-border)] shadow-sm',
            'transition-shadow duration-300',
            isHoveringCanvas && 'shadow-md',
          )}
          style={{
            backgroundColor: state.activeTheme.colors.background,
          }}
          onMouseEnter={() => setIsHoveringCanvas(true)}
          onMouseLeave={() => setIsHoveringCanvas(false)}
          onDragLeave={handleDragLeave}
        >
          {/* Email Content Area */}
          <div className="p-10">
            {state.document.blocks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24">
                <div className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                  <Type className="h-5 w-5 text-muted-foreground/70" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">Start writing your email</p>
                <p className="text-xs text-muted-foreground/60 mb-6">Type / for commands</p>
                <button
                  onClick={handleAddBlock}
                  className={cn(
                    'inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm',
                    'bg-foreground text-background font-medium',
                    'hover:bg-foreground/90 transition-colors duration-150',
                  )}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add block
                </button>
              </div>
            ) : (
              <div className="space-y-0.5">
                {state.isDragging && dropTargetIndex === 0 && <DropIndicator />}

                {state.document.blocks.map((block, index) => (
                  <div
                    key={block.id}
                    data-block-id={block.id}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDrop={handleDrop}
                    className={cn(
                      'transition-all duration-200 ease-out',
                      state.isDragging &&
                        state.draggedBlockId === block.id &&
                        'opacity-40 scale-[0.98]',
                    )}
                  >
                    <BlockRenderer
                      block={block}
                      onSlashCommand={() => handleSlashCommand(block.id)}
                    />
                    {state.isDragging && dropTargetIndex === index + 1 && <DropIndicator />}
                  </div>
                ))}
              </div>
            )}

            {/* Drop zone at the end - more subtle */}
            {state.isDragging && (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDropTargetIndex(state.document.blocks.length);
                }}
                onDrop={handleDropAtEnd}
                className={cn(
                  'h-24 mt-6 rounded-md border border-dashed border-muted-foreground/20',
                  'flex items-center justify-center transition-colors duration-150',
                  dropTargetIndex === state.document.blocks.length &&
                    'border-[var(--editor-highlight)] bg-[var(--editor-highlight)]/5',
                )}
              >
                <span className="text-xs text-muted-foreground/60">Drop here</span>
              </div>
            )}

            {/* Add block hint at bottom - very subtle */}
            {state.document.blocks.length > 0 && !state.isDragging && (
              <div className="mt-8 flex justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={handleAddBlock}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-1.5 text-xs',
                    'text-muted-foreground/60 hover:text-muted-foreground',
                    'rounded transition-colors duration-150',
                  )}
                >
                  <Plus className="h-3 w-3" />
                  Add block
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Slash Command Menu */}
      <SlashCommandMenu
        isOpen={showSlashMenu}
        onClose={() => setShowSlashMenu(false)}
        onSelect={handleSelectBlockType}
        position={slashMenuPosition}
      />
    </div>
  );
}
