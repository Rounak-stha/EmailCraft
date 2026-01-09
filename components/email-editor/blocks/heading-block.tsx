'use client';

import type React from 'react';

import { useRef, useEffect, type KeyboardEvent } from 'react';
import { useEditor } from '@/lib/email-editor/editor-context';
import type { HeadingBlock as HeadingBlockType } from '@/lib/email-editor/types';
import { BlockWrapper } from '../block-wrapper';

interface HeadingBlockProps {
  block: HeadingBlockType;
  onSlashCommand: () => void;
}

export function HeadingBlock({ block, onSlashCommand }: HeadingBlockProps) {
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

  const getFontSize = () => {
    switch (block.type) {
      case 'heading1':
        return state.activeTheme.typography.h1FontSize;
      case 'heading2':
        return state.activeTheme.typography.h2FontSize;
      case 'heading3':
        return state.activeTheme.typography.h3FontSize;
      default:
        return state.activeTheme.typography.baseFontSize;
    }
  };

  const getPlaceholder = () => {
    switch (block.type) {
      case 'heading1':
        return 'Heading 1';
      case 'heading2':
        return 'Heading 2';
      case 'heading3':
        return 'Heading 3';
      default:
        return 'Heading';
    }
  };

  const themeStyles = {
    fontFamily: state.activeTheme.typography.fontFamily,
    fontSize: getFontSize(),
    lineHeight: '1.2',
    fontWeight: 700,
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
        data-placeholder={getPlaceholder()}
        className="block-editable min-h-[1.2em] py-1 px-2 rounded outline-none"
        style={themeStyles}
      />
    </BlockWrapper>
  );
}
