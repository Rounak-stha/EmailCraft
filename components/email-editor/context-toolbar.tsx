'use client';

import type React from 'react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useEditor } from '@/lib/email-editor/editor-context';
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  ChevronUp,
  ChevronDown,
  Square,
  Circle,
  Bold,
  Minus,
  Plus,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const TEXT_COLORS = [
  { color: '#000000', name: 'Black' },
  { color: '#374151', name: 'Gray 700' },
  { color: '#6B7280', name: 'Gray 500' },
  { color: '#DC2626', name: 'Red' },
  { color: '#2563EB', name: 'Blue' },
  { color: '#059669', name: 'Green' },
];

export function ContextToolbar() {
  const { state, dispatch } = useEditor();
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const selectedBlock = state.document.blocks.find((b) => b.id === state.selectedBlockId);

  const isTextBlock =
    selectedBlock?.type === 'paragraph' ||
    selectedBlock?.type === 'heading1' ||
    selectedBlock?.type === 'heading2' ||
    selectedBlock?.type === 'heading3';

  const isImageBlock = selectedBlock?.type === 'image';
  const isButtonBlock = selectedBlock?.type === 'button';

  useEffect(() => {
    const handleFocusChange = (e: FocusEvent) => {
      const editorCanvas = document.querySelector('[data-editor-canvas]');
      const toolbar = toolbarRef.current;

      // Check if focus is within editor or toolbar
      const focusInEditor = editorCanvas?.contains(e.target as Node);
      const focusInToolbar = toolbar?.contains(e.target as Node);

      if (!focusInEditor && !focusInToolbar) {
        // Small delay to allow clicking toolbar buttons
        hideTimeoutRef.current = setTimeout(() => {
          dispatch({ type: 'SELECT_BLOCK', payload: null });
        }, 150);
      } else if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };

    document.addEventListener('focusin', handleFocusChange);
    return () => {
      document.removeEventListener('focusin', handleFocusChange);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    };
  }, [dispatch]);

  useEffect(() => {
    if (!state.selectedBlockId) {
      setIsVisible(false);
      return;
    }

    const updatePosition = () => {
      const blockElement = document.querySelector(`[data-block-id="${state.selectedBlockId}"]`);

      if (blockElement) {
        const rect = blockElement.getBoundingClientRect();
        const toolbarWidth = toolbarRef.current?.offsetWidth || 300;

        const left = Math.max(16, rect.left + rect.width / 2 - toolbarWidth / 2);
        const top = rect.top + window.scrollY - 52;

        setPosition({ top: Math.max(8, top), left });
        setIsVisible(true);
      }
    };

    const timer = setTimeout(updatePosition, 10);
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [state.selectedBlockId]);

  const updateBlockStyles = useCallback(
    (updates: Record<string, unknown>) => {
      if (!selectedBlock) return;
      dispatch({
        type: 'UPDATE_BLOCK',
        payload: {
          id: selectedBlock.id,
          updates: {
            styles: { ...selectedBlock.styles, ...updates },
          },
        },
      });
    },
    [selectedBlock, dispatch],
  );

  const updateBlockProperty = useCallback(
    (updates: Record<string, unknown>) => {
      if (!selectedBlock) return;
      dispatch({
        type: 'UPDATE_BLOCK',
        payload: {
          id: selectedBlock.id,
          updates,
        },
      });
    },
    [selectedBlock, dispatch],
  );

  const updateThemeOverride = useCallback(
    (key: string, value: string | undefined) => {
      if (!selectedBlock) return;
      dispatch({
        type: 'UPDATE_BLOCK',
        payload: {
          id: selectedBlock.id,
          updates: {
            themeOverrides: { ...selectedBlock.themeOverrides, [key]: value },
          },
        },
      });
    },
    [selectedBlock, dispatch],
  );

  if (!selectedBlock || !isVisible) return null;

  const currentAlign = selectedBlock.styles?.textAlign || 'left';
  const paddingTop = selectedBlock.styles?.paddingTop ?? 8;
  const paddingBottom = selectedBlock.styles?.paddingBottom ?? 8;
  const currentRadius = (selectedBlock as { borderRadius?: number }).borderRadius ?? 8;
  const currentWeight = selectedBlock.styles?.fontWeight || 'normal';
  const currentColor = selectedBlock.themeOverrides?.color;

  return (
    <div
      ref={toolbarRef}
      className={cn(
        'fixed z-[100] flex items-center gap-1 h-10',
        'bg-[#1a1a1a] border border-[#333] rounded-lg shadow-2xl',
        'px-1 animate-in fade-in-0 slide-in-from-bottom-1 duration-150',
      )}
      style={{ top: position.top, left: position.left }}
      onMouseDown={(e) => e.preventDefault()} // Prevent focus loss when clicking toolbar
    >
      {/* Spacing - Vertical with up/down controls */}
      <div className="flex items-center h-8 bg-[#252525] rounded-md">
        <div className="flex flex-col items-center w-6">
          <button
            onClick={() => updateBlockStyles({ paddingTop: Math.min(paddingTop + 4, 64) })}
            className="h-4 w-6 flex items-center justify-center text-[#888] hover:text-white transition-colors"
            title="Increase top spacing"
          >
            <ChevronUp className="h-3 w-3" />
          </button>
          <button
            onClick={() => updateBlockStyles({ paddingTop: Math.max(paddingTop - 4, 0) })}
            className="h-4 w-6 flex items-center justify-center text-[#888] hover:text-white transition-colors"
            title="Decrease top spacing"
          >
            <ChevronDown className="h-3 w-3" />
          </button>
        </div>
        <div className="w-8 text-center text-[11px] font-mono text-[#888] select-none">
          {paddingTop}
        </div>
        <div className="w-px h-5 bg-[#333]" />
        <div className="w-8 text-center text-[11px] font-mono text-[#888] select-none">
          {paddingBottom}
        </div>
        <div className="flex flex-col items-center w-6">
          <button
            onClick={() =>
              updateBlockStyles({
                paddingBottom: Math.min(paddingBottom + 4, 64),
              })
            }
            className="h-4 w-6 flex items-center justify-center text-[#888] hover:text-white transition-colors"
            title="Increase bottom spacing"
          >
            <ChevronUp className="h-3 w-3" />
          </button>
          <button
            onClick={() =>
              updateBlockStyles({
                paddingBottom: Math.max(paddingBottom - 4, 0),
              })
            }
            className="h-4 w-6 flex items-center justify-center text-[#888] hover:text-white transition-colors"
            title="Decrease bottom spacing"
          >
            <ChevronDown className="h-3 w-3" />
          </button>
        </div>
      </div>

      <div className="w-px h-6 bg-[#333]" />

      {/* Alignment - Direct toggle buttons */}
      {(isTextBlock || isImageBlock || isButtonBlock) && (
        <>
          <div className="flex items-center gap-0.5 h-8 bg-[#252525] rounded-md px-0.5">
            <ToolbarIconButton
              active={currentAlign === 'left'}
              onClick={() => updateBlockStyles({ textAlign: 'left' })}
              title="Align left"
            >
              <AlignLeft className="h-3.5 w-3.5" />
            </ToolbarIconButton>
            <ToolbarIconButton
              active={currentAlign === 'center'}
              onClick={() => updateBlockStyles({ textAlign: 'center' })}
              title="Align center"
            >
              <AlignCenter className="h-3.5 w-3.5" />
            </ToolbarIconButton>
            <ToolbarIconButton
              active={currentAlign === 'right'}
              onClick={() => updateBlockStyles({ textAlign: 'right' })}
              title="Align right"
            >
              <AlignRight className="h-3.5 w-3.5" />
            </ToolbarIconButton>
          </div>
          <div className="w-px h-6 bg-[#333]" />
        </>
      )}

      {/* Border Radius - Visual toggle between sharp and rounded */}
      {(isImageBlock || isButtonBlock) && (
        <>
          <div className="flex items-center gap-0.5 h-8 bg-[#252525] rounded-md px-0.5">
            <ToolbarIconButton
              active={currentRadius === 0}
              onClick={() => updateBlockProperty({ borderRadius: 0 })}
              title="Sharp corners"
            >
              <Square className="h-3.5 w-3.5" />
            </ToolbarIconButton>
            <ToolbarIconButton
              active={currentRadius === 8}
              onClick={() => updateBlockProperty({ borderRadius: 8 })}
              title="Rounded corners"
            >
              <div className="h-3.5 w-3.5 border-2 border-current rounded" />
            </ToolbarIconButton>
            <ToolbarIconButton
              active={currentRadius === 16}
              onClick={() => updateBlockProperty({ borderRadius: 16 })}
              title="More rounded"
            >
              <div className="h-3.5 w-3.5 border-2 border-current rounded-lg" />
            </ToolbarIconButton>
            <ToolbarIconButton
              active={currentRadius >= 999}
              onClick={() => updateBlockProperty({ borderRadius: 999 })}
              title="Fully rounded"
            >
              <Circle className="h-3.5 w-3.5" />
            </ToolbarIconButton>
          </div>
          <div className="w-px h-6 bg-[#333]" />
        </>
      )}

      {/* Text Weight - Simple toggle */}
      {isTextBlock && (
        <>
          <ToolbarIconButton
            active={currentWeight === 'bold' || currentWeight === 'semibold'}
            onClick={() =>
              updateBlockStyles({
                fontWeight:
                  currentWeight === 'bold' || currentWeight === 'semibold' ? 'normal' : 'semibold',
              })
            }
            title="Bold text"
            className="h-8 w-8"
          >
            <Bold className="h-3.5 w-3.5" />
          </ToolbarIconButton>
          <div className="w-px h-6 bg-[#333]" />
        </>
      )}

      {/* Color swatches - Direct selection */}
      {isTextBlock && (
        <div className="flex items-center gap-1 px-1">
          {TEXT_COLORS.map(({ color, name }) => (
            <button
              key={color}
              onClick={() =>
                updateThemeOverride('color', currentColor === color ? undefined : color)
              }
              className={cn(
                'w-5 h-5 rounded-full transition-all duration-150',
                'hover:scale-110 hover:ring-2 hover:ring-white/20',
                currentColor === color && 'ring-2 ring-white scale-110',
              )}
              style={{ backgroundColor: color }}
              title={name}
            />
          ))}
          {currentColor && (
            <>
              <div className="w-px h-4 bg-[#333] mx-0.5" />
              <button
                onClick={() => updateThemeOverride('color', undefined)}
                className="text-[10px] text-[#666] hover:text-[#999] transition-colors px-1"
                title="Reset to theme color"
              >
                Reset
              </button>
            </>
          )}
        </div>
      )}

      {/* Image-specific width control */}
      {isImageBlock && (
        <div className="flex items-center h-8 bg-[#252525] rounded-md">
          <button
            onClick={() => {
              const currentWidth = (selectedBlock as { width?: number }).width || 100;
              updateBlockProperty({ width: Math.max(currentWidth - 10, 30) });
            }}
            className="h-8 w-7 flex items-center justify-center text-[#888] hover:text-white transition-colors"
            title="Decrease width"
          >
            <Minus className="h-3 w-3" />
          </button>
          <div className="w-10 text-center text-[11px] font-mono text-[#888] select-none">
            {(selectedBlock as { width?: number }).width || 100}%
          </div>
          <button
            onClick={() => {
              const currentWidth = (selectedBlock as { width?: number }).width || 100;
              updateBlockProperty({ width: Math.min(currentWidth + 10, 100) });
            }}
            className="h-8 w-7 flex items-center justify-center text-[#888] hover:text-white transition-colors"
            title="Increase width"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>
      )}
    </div>
  );
}

function ToolbarIconButton({
  children,
  active,
  onClick,
  title,
  className,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  title?: string;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={cn(
        'h-7 w-7 flex items-center justify-center rounded transition-all duration-100',
        active ? 'bg-white/10 text-white' : 'text-[#888] hover:text-white hover:bg-white/5',
        className,
      )}
    >
      {children}
    </button>
  );
}
