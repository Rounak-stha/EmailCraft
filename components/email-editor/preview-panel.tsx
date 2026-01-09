'use client';

import type React from 'react';

import { useState } from 'react';
import { useEditor } from '@/lib/email-editor/editor-context';
import { Button } from '@/components/ui/button';
import { Monitor, Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Block } from '@/lib/email-editor/types';

type ViewMode = 'desktop' | 'mobile';

export function PreviewPanel() {
  const { state } = useEditor();
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');

  const renderBlockPreview = (block: Block): React.ReactNode => {
    const theme = state.activeTheme;

    switch (block.type) {
      case 'paragraph':
        return (
          <p
            key={block.id}
            style={{
              fontFamily: theme.typography.fontFamily,
              fontSize: theme.typography.baseFontSize,
              lineHeight: theme.typography.lineHeight,
              color: block.themeOverrides?.color || theme.colors.text,
              margin: `${theme.spacing.small} 0`,
              textAlign: block.styles?.textAlign || 'left',
            }}
          >
            {block.content || '\u00A0'}
          </p>
        );

      case 'heading1':
      case 'heading2':
      case 'heading3': {
        const fontSize =
          block.type === 'heading1'
            ? theme.typography.h1FontSize
            : block.type === 'heading2'
              ? theme.typography.h2FontSize
              : theme.typography.h3FontSize;
        return (
          <div
            key={block.id}
            style={{
              fontFamily: theme.typography.fontFamily,
              fontSize,
              fontWeight: 700,
              lineHeight: 1.2,
              color: block.themeOverrides?.color || theme.colors.text,
              margin: `${theme.spacing.medium} 0 ${theme.spacing.small} 0`,
              textAlign: block.styles?.textAlign || 'left',
            }}
          >
            {block.content || '\u00A0'}
          </div>
        );
      }

      case 'button':
        return (
          <div
            key={block.id}
            style={{
              textAlign: block.styles?.textAlign || 'center',
              margin: `${theme.spacing.medium} 0`,
            }}
          >
            <a
              href={block.url}
              style={{
                display: 'inline-block',
                backgroundColor:
                  block.themeOverrides?.backgroundColor || theme.button.backgroundColor,
                color: block.themeOverrides?.color || theme.button.textColor,
                borderRadius: theme.button.borderRadius,
                padding: theme.button.padding,
                fontFamily: theme.typography.fontFamily,
                fontSize: theme.typography.baseFontSize,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              {block.text}
            </a>
          </div>
        );

      case 'image':
        return block.src ? (
          <div key={block.id} style={{ margin: `${theme.spacing.medium} 0`, textAlign: 'center' }}>
            <img
              src={block.src || '/placeholder.svg'}
              alt={block.alt}
              style={{ maxWidth: '100%', height: 'auto', borderRadius: '4px' }}
            />
          </div>
        ) : null;

      case 'divider':
        return (
          <hr
            key={block.id}
            style={{
              border: 'none',
              borderTop: `${theme.divider.thickness} ${block.style || 'solid'} ${theme.divider.color}`,
              margin: `${theme.spacing.medium} 0`,
            }}
          />
        );

      case 'spacer':
        return <div key={block.id} style={{ height: block.height }} />;

      case 'columns2':
      case 'columns3': {
        const columnCount = block.type === 'columns2' ? 2 : 3;
        return (
          <table
            key={block.id}
            width="100%"
            cellPadding="0"
            cellSpacing="0"
            style={{ margin: `${theme.spacing.medium} 0` }}
          >
            <tbody>
              <tr>
                {block.columns.map((column, idx) => (
                  <td
                    key={column.id}
                    width={`${100 / columnCount}%`}
                    style={{ verticalAlign: 'top', padding: '0 8px' }}
                  >
                    {column.blocks.map((childBlock) => renderBlockPreview(childBlock))}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div className="w-[400px] border-l border-border bg-muted/30 flex flex-col">
      {/* Preview Header */}
      <div className="h-12 border-b border-border flex items-center justify-between px-4">
        <span className="text-sm font-medium">Preview</span>
        <div className="flex items-center gap-1 bg-muted rounded-md p-0.5">
          <Button
            variant={viewMode === 'desktop' ? 'secondary' : 'ghost'}
            size="sm"
            className="h-7 px-2"
            onClick={() => setViewMode('desktop')}
          >
            <Monitor className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'mobile' ? 'secondary' : 'ghost'}
            size="sm"
            className="h-7 px-2"
            onClick={() => setViewMode('mobile')}
          >
            <Smartphone className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Preview Content */}
      <div className="flex-1 overflow-auto p-4">
        <div
          className={cn(
            'mx-auto bg-white rounded-lg shadow-sm transition-all duration-300',
            viewMode === 'desktop' ? 'w-full' : 'w-[320px]',
          )}
          style={{ backgroundColor: state.activeTheme.colors.background }}
        >
          <div className="p-6">
            {state.document.blocks.map((block) => renderBlockPreview(block))}
          </div>
        </div>
      </div>
    </div>
  );
}
