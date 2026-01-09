'use client';

import { EditorProvider } from '@/lib/email-editor/editor-context';
import { EditorHeader } from './editor-header';
import { EditorCanvas } from './editor-canvas';
import { ContextToolbar } from './context-toolbar';

export function EmailEditor() {
  return (
    <EditorProvider>
      <div className="h-screen flex flex-col bg-[var(--editor-bg)]">
        <EditorHeader />
        <EditorCanvas />
        <ContextToolbar />
      </div>
    </EditorProvider>
  );
}
