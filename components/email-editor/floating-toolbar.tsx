'use client';

import { useEditor } from '@/lib/email-editor/editor-context';
import { Button } from '@/components/ui/button';
import { AlignLeft, AlignCenter, AlignRight, Palette, RotateCcw } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export function FloatingToolbar() {
  const { state, dispatch } = useEditor();

  if (!state.selectedBlockId) return null;

  const selectedBlock = state.document.blocks.find((b) => b.id === state.selectedBlockId);

  if (!selectedBlock) return null;

  // Only show for text blocks
  const isTextBlock =
    selectedBlock.type === 'paragraph' ||
    selectedBlock.type === 'heading1' ||
    selectedBlock.type === 'heading2' ||
    selectedBlock.type === 'heading3';

  if (!isTextBlock) return null;

  const handleAlignmentChange = (align: 'left' | 'center' | 'right') => {
    dispatch({
      type: 'UPDATE_BLOCK',
      payload: {
        id: selectedBlock.id,
        updates: {
          styles: { ...selectedBlock.styles, textAlign: align },
        },
      },
    });
  };

  const currentAlign = selectedBlock.styles?.textAlign || 'left';
  const hasOverrides = selectedBlock.themeOverrides?.color;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-2 duration-200">
      <div
        className={cn(
          'flex items-center gap-0.5 bg-popover border border-border rounded-lg shadow-lg p-1',
          'backdrop-blur-sm',
        )}
      >
        {/* Alignment */}
        <Button
          variant={currentAlign === 'left' ? 'secondary' : 'ghost'}
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => handleAlignmentChange('left')}
        >
          <AlignLeft className="h-4 w-4" />
        </Button>
        <Button
          variant={currentAlign === 'center' ? 'secondary' : 'ghost'}
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => handleAlignmentChange('center')}
        >
          <AlignCenter className="h-4 w-4" />
        </Button>
        <Button
          variant={currentAlign === 'right' ? 'secondary' : 'ghost'}
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => handleAlignmentChange('right')}
        >
          <AlignRight className="h-4 w-4" />
        </Button>

        <div className="w-px h-5 bg-border mx-1" />

        {/* Color override */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className={cn('h-8 w-8 p-0', hasOverrides && 'text-[var(--editor-highlight)]')}
            >
              <Palette className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-44 p-3" side="top">
            <div className="space-y-3">
              <p className="text-xs font-medium text-muted-foreground">Text Color</p>
              <div className="grid grid-cols-5 gap-2">
                {['#000000', '#374151', '#EF4444', '#3B82F6', '#10B981'].map((color) => (
                  <button
                    key={color}
                    onClick={() =>
                      dispatch({
                        type: 'UPDATE_BLOCK',
                        payload: {
                          id: selectedBlock.id,
                          updates: {
                            themeOverrides: {
                              ...selectedBlock.themeOverrides,
                              color,
                            },
                          },
                        },
                      })
                    }
                    className={cn(
                      'w-6 h-6 rounded-full border-2 transition-transform duration-150',
                      selectedBlock.themeOverrides?.color === color
                        ? 'border-foreground scale-110'
                        : 'border-transparent hover:scale-110',
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              {hasOverrides && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full h-7 text-xs gap-1.5"
                  onClick={() =>
                    dispatch({
                      type: 'UPDATE_BLOCK',
                      payload: {
                        id: selectedBlock.id,
                        updates: {
                          themeOverrides: {
                            ...selectedBlock.themeOverrides,
                            color: undefined,
                          },
                        },
                      },
                    })
                  }
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset to theme
                </Button>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
