'use client';

import type React from 'react';

import { useEditor } from '@/lib/email-editor/editor-context';
import type { DividerBlock as DividerBlockType } from '@/lib/email-editor/types';
import { BlockWrapper } from '../block-wrapper';

interface DividerBlockProps {
  block: DividerBlockType;
}

export function DividerBlock({ block }: DividerBlockProps) {
  const { state } = useEditor();

  const dividerStyle = {
    borderTopWidth: state.activeTheme.divider.thickness,
    borderTopColor: state.activeTheme.divider.color,
    borderTopStyle: block.style || 'solid',
  } as React.CSSProperties;

  return (
    <BlockWrapper blockId={block.id}>
      <div className="py-4 px-2">
        <hr style={dividerStyle} />
      </div>
    </BlockWrapper>
  );
}
