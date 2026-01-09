'use client';

import type React from 'react';
import { useRef, useEffect, type ReactNode } from 'react';
import { GripVertical, Trash2, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEditor } from '@/lib/email-editor/editor-context';

interface BlockWrapperProps {
  blockId: string;
  children: ReactNode;
  className?: string;
}

export function BlockWrapper({ blockId, children, className }: BlockWrapperProps) {
  const { state, dispatch } = useEditor();
  const isSelected = state.selectedBlockId === blockId;
  const wrapperRef = useRef<HTMLDivElement>(null);

  const block = state.document.blocks.find((b) => b.id === blockId);
  const paddingTop = block?.styles?.paddingTop ?? 8;
  const paddingBottom = block?.styles?.paddingBottom ?? 8;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const handleFocusIn = () => {
      dispatch({ type: 'SELECT_BLOCK', payload: blockId });
    };

    const handleClick = () => {
      dispatch({ type: 'SELECT_BLOCK', payload: blockId });
    };

    wrapper.addEventListener('focusin', handleFocusIn);
    wrapper.addEventListener('click', handleClick);

    return () => {
      wrapper.removeEventListener('focusin', handleFocusIn);
      wrapper.removeEventListener('click', handleClick);
    };
  }, [blockId, dispatch]);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: 'DELETE_BLOCK', payload: blockId });
  };

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: 'DUPLICATE_BLOCK', payload: blockId });
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text/plain', blockId);
    e.dataTransfer.effectAllowed = 'move';
    dispatch({ type: 'SET_DRAGGING', payload: { isDragging: true, blockId } });
  };

  const handleDragEnd = () => {
    dispatch({
      type: 'SET_DRAGGING',
      payload: { isDragging: false, blockId: null },
    });
  };

  return (
    <div
      ref={wrapperRef}
      data-block-id={blockId}
      className={cn(
        'group relative rounded-lg transition-all duration-150',
        isSelected && 'bg-blue-500/3',
        className,
      )}
      style={{
        paddingTop: `${paddingTop}px`,
        paddingBottom: `${paddingBottom}px`,
      }}
    >
      {/* Left side controls - drag handle */}
      <div
        className={cn(
          'absolute -left-10 top-1/2 -translate-y-1/2 flex items-center gap-0.5',
          'opacity-0 transition-opacity duration-150',
          'group-hover:opacity-100',
          isSelected && 'opacity-100',
        )}
      >
        <button
          draggable
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          className={cn(
            'drag-handle p-1.5 rounded-md text-muted-foreground/40',
            'hover:text-muted-foreground hover:bg-muted/50',
            'transition-colors duration-150',
          )}
          title="Drag to reorder"
        >
          <GripVertical className="h-4 w-4" />
        </button>
      </div>

      {/* Right side controls - actions */}
      <div
        className={cn(
          'absolute -right-[72px] top-1/2 -translate-y-1/2 flex items-center gap-0.5',
          'opacity-0 transition-opacity duration-150',
          'group-hover:opacity-100',
          isSelected && 'opacity-100',
        )}
      >
        <button
          onClick={handleDuplicate}
          className={cn(
            'p-1.5 rounded-md text-muted-foreground/40',
            'hover:text-muted-foreground hover:bg-muted/50',
            'transition-colors duration-150',
          )}
          title="Duplicate block"
        >
          <Copy className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={handleDelete}
          className={cn(
            'p-1.5 rounded-md text-muted-foreground/40',
            'hover:text-destructive hover:bg-destructive/10',
            'transition-colors duration-150',
          )}
          title="Delete block"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {children}
    </div>
  );
}
