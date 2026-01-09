'use client';

import { useState } from 'react';
import { useEditor } from '@/lib/email-editor/editor-context';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Undo2, Redo2 } from 'lucide-react';
import { ThemeEditor } from './theme-editor';
import { TemplatesPanel } from './templates-panel';
import { HtmlExport } from './html-export';

export function EditorHeader() {
  const { state, dispatch, themes } = useEditor();
  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState(state.document.name);

  const handleNameChange = () => {
    dispatch({
      type: 'SET_DOCUMENT',
      payload: { ...state.document, name },
    });
    setIsEditingName(false);
  };

  const handleThemeChange = (themeId: string) => {
    const theme = themes.find((t) => t.id === themeId);
    if (theme) {
      dispatch({ type: 'SET_THEME', payload: theme });
    }
  };

  return (
    <header className="h-14 border-b border-[var(--editor-border)] bg-[var(--editor-canvas)] flex items-center justify-between px-5">
      <div className="flex items-center gap-3">
        {/* Logo - more refined */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-foreground rounded flex items-center justify-center">
            <span className="text-background font-semibold text-xs">E</span>
          </div>
          <span className="font-medium text-sm tracking-tight">EmailCraft</span>
        </div>

        {/* Separator */}
        <div className="w-px h-5 bg-border/60 ml-1" />

        {/* Document Name - cleaner styling */}
        <div className="flex items-center">
          {isEditingName ? (
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={handleNameChange}
              onKeyDown={(e) => e.key === 'Enter' && handleNameChange()}
              className="h-7 w-44 text-sm"
              autoFocus
            />
          ) : (
            <button
              onClick={() => setIsEditingName(true)}
              className="text-sm text-muted-foreground hover:text-foreground px-2 py-1 rounded transition-colors duration-150"
            >
              {state.document.name}
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {/* Undo/Redo placeholder */}
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
        >
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
        >
          <Redo2 className="h-4 w-4" />
        </Button>

        <div className="w-px h-5 bg-border/60 mx-2" />

        {/* Templates */}
        <TemplatesPanel />

        {/* Theme Selector - more compact */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-1.5 h-8 text-sm font-normal">
              <div
                className="w-3 h-3 rounded-full border border-border/50"
                style={{ backgroundColor: state.activeTheme.colors.primary }}
              />
              <span className="text-muted-foreground">{state.activeTheme.name}</span>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[160px]">
            {themes.map((theme) => (
              <DropdownMenuItem
                key={theme.id}
                onClick={() => handleThemeChange(theme.id)}
                className="gap-2.5 text-sm"
              >
                <div
                  className="w-3.5 h-3.5 rounded-full border border-border/50"
                  style={{ backgroundColor: theme.colors.primary }}
                />
                {theme.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme Editor */}
        <ThemeEditor />

        <div className="w-px h-5 bg-border/60 mx-2" />

        {/* Export */}
        <HtmlExport />
      </div>
    </header>
  );
}
