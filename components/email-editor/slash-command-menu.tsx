'use client';

import type React from 'react';
import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import type { BlockType } from '@/lib/email-editor/types';
import {
  Type,
  Heading1,
  Heading2,
  Heading3,
  ImageIcon,
  MousePointerClick,
  Minus,
  Columns2,
  Columns3,
} from 'lucide-react';

interface SlashCommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (type: BlockType) => void;
  position: { x: number; y: number };
}

const blockCommands: {
  type: BlockType;
  label: string;
  icon: React.ReactNode;
  description: string;
  shortcut?: string;
}[] = [
  {
    type: 'paragraph',
    label: 'Text',
    icon: <Type className="h-4 w-4" />,
    description: 'Plain text block',
    shortcut: 'p',
  },
  {
    type: 'heading1',
    label: 'Heading 1',
    icon: <Heading1 className="h-4 w-4" />,
    description: 'Large heading',
    shortcut: 'h1',
  },
  {
    type: 'heading2',
    label: 'Heading 2',
    icon: <Heading2 className="h-4 w-4" />,
    description: 'Medium heading',
    shortcut: 'h2',
  },
  {
    type: 'heading3',
    label: 'Heading 3',
    icon: <Heading3 className="h-4 w-4" />,
    description: 'Small heading',
    shortcut: 'h3',
  },
  {
    type: 'image',
    label: 'Image',
    icon: <ImageIcon className="h-4 w-4" />,
    description: 'Add an image',
    shortcut: 'img',
  },
  {
    type: 'button',
    label: 'Button',
    icon: <MousePointerClick className="h-4 w-4" />,
    description: 'Call-to-action',
    shortcut: 'btn',
  },
  {
    type: 'divider',
    label: 'Divider',
    icon: <Minus className="h-4 w-4" />,
    description: 'Horizontal line',
    shortcut: 'hr',
  },
  {
    type: 'columns2',
    label: '2 Columns',
    icon: <Columns2 className="h-4 w-4" />,
    description: 'Two column layout',
    shortcut: '2col',
  },
  {
    type: 'columns3',
    label: '3 Columns',
    icon: <Columns3 className="h-4 w-4" />,
    description: 'Three column layout',
    shortcut: '3col',
  },
];

export function SlashCommandMenu({ isOpen, onClose, onSelect, position }: SlashCommandMenuProps) {
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredCommands = blockCommands.filter(
    (cmd) =>
      cmd.label.toLowerCase().includes(search.toLowerCase()) ||
      cmd.description.toLowerCase().includes(search.toLowerCase()) ||
      cmd.shortcut?.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(
            (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length,
          );
          break;
        case 'Enter':
          e.preventDefault();
          if (filteredCommands[selectedIndex]) {
            onSelect(filteredCommands[selectedIndex].type);
          }
          break;
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, filteredCommands, selectedIndex, onClose, onSelect]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      className={cn(
        'fixed z-50 w-64 bg-popover border border-border rounded-lg shadow-lg overflow-hidden',
        'animate-in fade-in-0 zoom-in-95 duration-150',
      )}
      style={{
        left: Math.min(position.x, window.innerWidth - 280),
        top: Math.min(position.y, window.innerHeight - 400),
      }}
    >
      <div className="p-2 border-b border-border/50">
        <input
          ref={inputRef}
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setSelectedIndex(0);
          }}
          placeholder="Search blocks..."
          className="w-full px-2 py-1.5 text-sm bg-transparent outline-none placeholder:text-muted-foreground/50"
        />
      </div>
      <div className="max-h-[280px] overflow-y-auto p-1.5">
        {filteredCommands.length === 0 ? (
          <div className="px-3 py-8 text-center text-sm text-muted-foreground/60">
            No blocks found
          </div>
        ) : (
          filteredCommands.map((cmd, index) => (
            <button
              key={cmd.type}
              onClick={() => onSelect(cmd.type)}
              onMouseEnter={() => setSelectedIndex(index)}
              className={cn(
                'w-full flex items-center gap-3 px-2.5 py-2 rounded-md text-left',
                'transition-colors duration-100',
                index === selectedIndex ? 'bg-muted' : 'hover:bg-muted/50',
              )}
            >
              <div
                className={cn(
                  'flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-md',
                  'bg-background border border-border/50 text-muted-foreground',
                )}
              >
                {cmd.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium">{cmd.label}</div>
                <div className="text-xs text-muted-foreground/70">{cmd.description}</div>
              </div>
              {cmd.shortcut && (
                <span className="text-[10px] text-muted-foreground/50 font-mono">
                  {cmd.shortcut}
                </span>
              )}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
