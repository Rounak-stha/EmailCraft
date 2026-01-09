'use client';

import type React from 'react';
import { useState, useRef, useCallback, useEffect } from 'react';
import { ImageIcon, Upload, Settings2 } from 'lucide-react';
import { useEditor } from '@/lib/email-editor/editor-context';
import type { ImageBlock as ImageBlockType } from '@/lib/email-editor/types';
import { BlockWrapper } from '../block-wrapper';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface ImageBlockProps {
  block: ImageBlockType;
}

export function ImageBlock({ block }: ImageBlockProps) {
  const { dispatch } = useEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [src, setSrc] = useState(block.src);
  const [alt, setAlt] = useState(block.alt);
  const [isResizing, setIsResizing] = useState(false);
  const [imageWidth, setImageWidth] = useState(block.width || 100);
  const [isHovered, setIsHovered] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const startXRef = useRef(0);
  const startWidthRef = useRef(0);

  const borderRadius = block.borderRadius ?? 8;

  const handleSave = () => {
    dispatch({
      type: 'UPDATE_BLOCK',
      payload: { id: block.id, updates: { src, alt } },
    });
    setIsEditing(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        setSrc(dataUrl);
        dispatch({
          type: 'UPDATE_BLOCK',
          payload: { id: block.id, updates: { src: dataUrl } },
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResizeStart = useCallback(
    (e: React.MouseEvent, side: 'left' | 'right') => {
      e.preventDefault();
      e.stopPropagation();
      setIsResizing(true);
      startXRef.current = e.clientX;
      startWidthRef.current = imageWidth;

      const handleMouseMove = (e: MouseEvent) => {
        if (!imageRef.current) return;

        const containerWidth = imageRef.current.parentElement?.offsetWidth || 500;
        const deltaX = e.clientX - startXRef.current;
        const deltaPercent = (deltaX / containerWidth) * 100;

        const multiplier = side === 'right' ? 2 : -2;
        let newWidth = startWidthRef.current + deltaPercent * multiplier;

        newWidth = Math.max(20, Math.min(100, newWidth));
        setImageWidth(newWidth);
      };

      const handleMouseUp = () => {
        setIsResizing(false);
        dispatch({
          type: 'UPDATE_BLOCK',
          payload: { id: block.id, updates: { width: imageWidth } },
        });
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    [imageWidth, block.id, dispatch],
  );

  useEffect(() => {
    if (block.width && block.width !== imageWidth && !isResizing) {
      setImageWidth(block.width);
    }
  }, [block.width]);

  const alignment = block.styles?.textAlign || 'center';
  const justifyClass =
    alignment === 'left'
      ? 'justify-start'
      : alignment === 'right'
        ? 'justify-end'
        : 'justify-center';

  return (
    <BlockWrapper blockId={block.id}>
      <div
        className={cn('px-2', isHovered && 'relative')}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {block.src ? (
          <div className={cn('flex', justifyClass)}>
            <div
              ref={imageRef}
              className="relative group/image"
              style={{ width: `${imageWidth}%`, maxWidth: '100%' }}
            >
              <img
                src={block.src || '/placeholder.svg'}
                alt={block.alt}
                className={cn(
                  'w-full h-auto transition-all duration-200',
                  isResizing && 'select-none',
                )}
                style={{
                  borderRadius: borderRadius === 999 ? '9999px' : `${borderRadius}px`,
                }}
                draggable={false}
              />

              {(isHovered || isResizing) && (
                <>
                  <div
                    onMouseDown={(e) => handleResizeStart(e, 'left')}
                    className={cn(
                      'absolute left-0 top-0 bottom-0 w-3 cursor-ew-resize',
                      'flex items-center justify-center',
                      'opacity-0 group-hover/image:opacity-100 transition-opacity duration-150',
                      isResizing && 'opacity-100',
                    )}
                  >
                    <div
                      className={cn(
                        'w-1 h-12 max-h-[50%] rounded-full bg-foreground/20',
                        'hover:bg-foreground/40 transition-colors duration-150',
                        isResizing && 'bg-[var(--editor-highlight)]',
                      )}
                    />
                  </div>

                  <div
                    onMouseDown={(e) => handleResizeStart(e, 'right')}
                    className={cn(
                      'absolute right-0 top-0 bottom-0 w-3 cursor-ew-resize',
                      'flex items-center justify-center',
                      'opacity-0 group-hover/image:opacity-100 transition-opacity duration-150',
                      isResizing && 'opacity-100',
                    )}
                  >
                    <div
                      className={cn(
                        'w-1 h-12 max-h-[50%] rounded-full bg-foreground/20',
                        'hover:bg-foreground/40 transition-colors duration-150',
                        isResizing && 'bg-[var(--editor-highlight)]',
                      )}
                    />
                  </div>
                </>
              )}

              {isHovered && !isResizing && (
                <Popover open={isEditing} onOpenChange={setIsEditing}>
                  <PopoverTrigger asChild>
                    <button
                      className={cn(
                        'absolute top-2 right-2 p-1.5 rounded-md',
                        'bg-black/50 text-white backdrop-blur-sm',
                        'opacity-0 group-hover/image:opacity-100',
                        'hover:bg-black/70 transition-all duration-150',
                      )}
                    >
                      <Settings2 className="h-3.5 w-3.5" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-72" align="end">
                    <div className="grid gap-4">
                      <div className="space-y-1">
                        <h4 className="font-medium text-sm">Image Settings</h4>
                        <p className="text-xs text-muted-foreground">
                          Change image or edit properties.
                        </p>
                      </div>
                      <div className="grid gap-3">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className={cn(
                            'flex items-center justify-center gap-2 px-3 py-2',
                            'border border-input rounded-md text-sm',
                            'hover:bg-muted transition-colors duration-150',
                          )}
                        >
                          <Upload className="h-3.5 w-3.5" />
                          Replace Image
                        </button>
                        <div className="relative">
                          <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                          </div>
                          <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-popover px-2 text-muted-foreground">or</span>
                          </div>
                        </div>
                        <div className="grid gap-1.5">
                          <Label htmlFor="image-src" className="text-xs">
                            Image URL
                          </Label>
                          <Input
                            id="image-src"
                            value={src}
                            onChange={(e) => setSrc(e.target.value)}
                            placeholder="https://example.com/image.jpg"
                            className="h-8 text-sm"
                          />
                        </div>
                        <div className="grid gap-1.5">
                          <Label htmlFor="image-alt" className="text-xs">
                            Alt Text
                          </Label>
                          <Input
                            id="image-alt"
                            value={alt}
                            onChange={(e) => setAlt(e.target.value)}
                            placeholder="Describe the image"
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
              )}

              {isResizing && (
                <div
                  className={cn(
                    'absolute -bottom-6 left-1/2 -translate-x-1/2',
                    'px-2 py-0.5 rounded text-xs font-mono',
                    'bg-foreground text-background',
                  )}
                >
                  {Math.round(imageWidth)}%
                </div>
              )}
            </div>
          </div>
        ) : (
          <Popover open={isEditing} onOpenChange={setIsEditing}>
            <PopoverTrigger asChild>
              <div
                className={cn(
                  'flex flex-col items-center justify-center py-12 px-6',
                  'border border-dashed border-muted-foreground/20 rounded-lg',
                  'cursor-pointer transition-all duration-200',
                  'hover:border-muted-foreground/40 hover:bg-muted/30',
                )}
              >
                <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center mb-3">
                  <ImageIcon className="h-4 w-4 text-muted-foreground/60" />
                </div>
                <p className="text-sm text-muted-foreground/80">Click to add an image</p>
                <p className="text-xs text-muted-foreground/50 mt-1">or drag and drop</p>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-72">
              <div className="grid gap-4">
                <div className="space-y-1">
                  <h4 className="font-medium text-sm">Add Image</h4>
                  <p className="text-xs text-muted-foreground">Upload an image or paste a URL.</p>
                </div>
                <div className="grid gap-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className={cn(
                      'flex items-center justify-center gap-2 px-3 py-2',
                      'border border-input rounded-md text-sm',
                      'hover:bg-muted transition-colors duration-150',
                    )}
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Upload Image
                  </button>
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-popover px-2 text-muted-foreground">or</span>
                    </div>
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="image-src" className="text-xs">
                      Image URL
                    </Label>
                    <Input
                      id="image-src"
                      value={src}
                      onChange={(e) => setSrc(e.target.value)}
                      placeholder="https://example.com/image.jpg"
                      className="h-8 text-sm"
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="image-alt" className="text-xs">
                      Alt Text
                    </Label>
                    <Input
                      id="image-alt"
                      value={alt}
                      onChange={(e) => setAlt(e.target.value)}
                      placeholder="Describe the image"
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
                    Add Image
                  </button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        )}
      </div>
    </BlockWrapper>
  );
}
