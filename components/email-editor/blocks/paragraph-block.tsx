'use client';

import type React from 'react';

import { useRef, useEffect, type KeyboardEvent } from 'react';
import { useEditor } from '@/lib/email-editor/editor-context';
import type { ParagraphBlock as ParagraphBlockType } from '@/lib/email-editor/types';
import { BlockWrapper } from '../block-wrapper';

interface ParagraphBlockProps {
  block: ParagraphBlockType;
  onSlashCommand: () => void;
}

export function ParagraphBlock({ block, onSlashCommand }: ParagraphBlockProps) {
  const { state, dispatch } = useEditor();
  const contentRef = useRef<HTMLDivElement>(null);
  const isSelected = state.selectedBlockId === block.id;

  useEffect(() => {
    if (isSelected && contentRef.current) {
      contentRef.current.focus();
    }
  }, [isSelected]);

  useEffect(() => {
    if (contentRef.current && contentRef.current.textContent !== block.content) {
      contentRef.current.textContent = block.content;
    }
  }, [block.id]);

  const handleInput = () => {
    if (contentRef.current) {
      const newContent = contentRef.current.textContent || '';
      dispatch({
        type: 'UPDATE_BLOCK',
        payload: { id: block.id, updates: { content: newContent } },
      });
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const content = contentRef.current?.textContent || '';

    if (e.key === '/' && content === '') {
      e.preventDefault();
      onSlashCommand();
    }

    if (e.key === 'Backspace' && content === '') {
      e.preventDefault();
      dispatch({ type: 'DELETE_BLOCK', payload: block.id });
    }

    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      dispatch({
        type: 'INSERT_BLOCK_AT_CURSOR',
        payload: { type: 'paragraph', afterBlockId: block.id },
      });
    }
  };

  const themeStyles = {
    fontFamily: state.activeTheme.typography.fontFamily,
    fontSize: state.activeTheme.typography.baseFontSize,
    lineHeight: state.activeTheme.typography.lineHeight,
    color: block.themeOverrides?.color || state.activeTheme.colors.text,
    textAlign: block.styles?.textAlign || 'left',
  } as React.CSSProperties;

  return (
    <BlockWrapper blockId={block.id}>
      <div
        ref={contentRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        data-placeholder="Type something, or press '/' for commands..."
        className="block-editable min-h-[1.5em] py-1 px-2 rounded outline-none"
        style={themeStyles}
      />
    </BlockWrapper>
  );
}
