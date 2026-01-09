'use client';

import { useState } from 'react';
import { useEditor } from '@/lib/email-editor/editor-context';
import type { ButtonBlock as ButtonBlockType } from '@/lib/email-editor/types';
import { BlockWrapper } from '../block-wrapper';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface ButtonBlockProps {
  block: ButtonBlockType;
}

export function ButtonBlock({ block }: ButtonBlockProps) {
  const { state, dispatch } = useEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(block.text);
  const [url, setUrl] = useState(block.url);

  const handleSave = () => {
    dispatch({
      type: 'UPDATE_BLOCK',
      payload: { id: block.id, updates: { text, url } },
    });
    setIsEditing(false);
  };

  const borderRadius = block.borderRadius ?? 8;
  const radiusStyle = borderRadius === 999 ? '9999px' : `${borderRadius}px`;

  const buttonStyle = {
    backgroundColor:
      block.themeOverrides?.backgroundColor || state.activeTheme.button.backgroundColor,
    color: block.themeOverrides?.color || state.activeTheme.button.textColor,
    borderRadius: radiusStyle,
    padding: state.activeTheme.button.padding,
    fontFamily: state.activeTheme.typography.fontFamily,
    fontSize: state.activeTheme.typography.baseFontSize,
    fontWeight: 600,
    display: 'inline-block',
    textDecoration: 'none',
    textAlign: 'center' as const,
    cursor: 'pointer',
    border: 'none',
  };

  return (
    <BlockWrapper blockId={block.id}>
      <div className="px-2" style={{ textAlign: block.styles?.textAlign || 'center' }}>
        <Popover open={isEditing} onOpenChange={setIsEditing}>
          <PopoverTrigger asChild>
            <button style={buttonStyle} className="transition-opacity hover:opacity-90">
              {block.text}
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-72">
            <div className="grid gap-4">
              <div className="space-y-1">
                <h4 className="font-medium text-sm">Button Settings</h4>
                <p className="text-xs text-muted-foreground">
                  Configure your button text and link.
                </p>
              </div>
              <div className="grid gap-3">
                <div className="grid gap-1.5">
                  <Label htmlFor="button-text" className="text-xs">
                    Text
                  </Label>
                  <Input
                    id="button-text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Button text"
                    className="h-8 text-sm"
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="button-url" className="text-xs">
                    URL
                  </Label>
                  <Input
                    id="button-url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="h-8 text-sm"
                  />
                </div>
                <button
                  onClick={handleSave}
                  className={cn(
                    'mt-1 px-3 py-2 rounded-md text-sm font-medium',
                    'bg-foreground text-background',
                    'hover:bg-foreground/90 transition-colors duration-150',
                  )}
                >
                  Save
                </button>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </BlockWrapper>
  );
}
