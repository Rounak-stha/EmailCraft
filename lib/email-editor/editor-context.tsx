'use client';

import type React from 'react';

import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { Block, BlockType, EmailDocument, EmailTheme, EditorState } from './types';
import { defaultTheme, defaultThemes } from './default-theme';
import { createBlock, generateId } from './utils';

type EditorAction =
  | { type: 'SET_DOCUMENT'; payload: EmailDocument }
  | { type: 'ADD_BLOCK'; payload: { block: Block; index?: number } }
  | { type: 'UPDATE_BLOCK'; payload: { id: string; updates: Partial<Block> } }
  | { type: 'DELETE_BLOCK'; payload: string }
  | { type: 'DUPLICATE_BLOCK'; payload: string }
  | { type: 'MOVE_BLOCK'; payload: { fromIndex: number; toIndex: number } }
  | { type: 'SELECT_BLOCK'; payload: string | null }
  | { type: 'SET_THEME'; payload: EmailTheme }
  | {
      type: 'SET_DRAGGING';
      payload: { isDragging: boolean; blockId: string | null };
    }
  | {
      type: 'INSERT_BLOCK_AT_CURSOR';
      payload: { type: BlockType; afterBlockId?: string };
    };

const initialDocument: EmailDocument = {
  id: generateId(),
  name: 'Untitled Email',
  blocks: [
    { id: generateId(), type: 'heading1', content: 'Welcome to your email' },
    {
      id: generateId(),
      type: 'paragraph',
      content: 'Start typing or use / to add blocks...',
    },
  ],
  themeId: 'default',
  createdAt: new Date(),
  updatedAt: new Date(),
};

const initialState: EditorState = {
  document: initialDocument,
  selectedBlockId: null,
  activeTheme: defaultTheme,
  isDragging: false,
  draggedBlockId: null,
};

function editorReducer(state: EditorState, action: EditorAction): EditorState {
  switch (action.type) {
    case 'SET_DOCUMENT':
      return { ...state, document: action.payload };

    case 'ADD_BLOCK': {
      const { block, index } = action.payload;
      const newBlocks = [...state.document.blocks];
      if (index !== undefined) {
        newBlocks.splice(index, 0, block);
      } else {
        newBlocks.push(block);
      }
      return {
        ...state,
        document: {
          ...state.document,
          blocks: newBlocks,
          updatedAt: new Date(),
        },
        selectedBlockId: block.id,
      };
    }

    case 'UPDATE_BLOCK': {
      const { id, updates } = action.payload;
      return {
        ...state,
        document: {
          ...state.document,
          blocks: state.document.blocks.map((block) =>
            block.id === id ? { ...block, ...updates } : block,
          ),
          updatedAt: new Date(),
        },
      };
    }

    case 'DELETE_BLOCK': {
      const blockIndex = state.document.blocks.findIndex((b) => b.id === action.payload);
      const newBlocks = state.document.blocks.filter((b) => b.id !== action.payload);
      const newSelectedId =
        newBlocks.length > 0 ? (newBlocks[Math.max(0, blockIndex - 1)]?.id ?? null) : null;
      return {
        ...state,
        document: {
          ...state.document,
          blocks: newBlocks,
          updatedAt: new Date(),
        },
        selectedBlockId: newSelectedId,
      };
    }

    case 'DUPLICATE_BLOCK': {
      const blockIndex = state.document.blocks.findIndex((b) => b.id === action.payload);
      if (blockIndex === -1) return state;

      const originalBlock = state.document.blocks[blockIndex];
      const duplicatedBlock = {
        ...JSON.parse(JSON.stringify(originalBlock)),
        id: generateId(),
      };

      const newBlocks = [...state.document.blocks];
      newBlocks.splice(blockIndex + 1, 0, duplicatedBlock);

      return {
        ...state,
        document: {
          ...state.document,
          blocks: newBlocks,
          updatedAt: new Date(),
        },
        selectedBlockId: duplicatedBlock.id,
      };
    }

    case 'MOVE_BLOCK': {
      const { fromIndex, toIndex } = action.payload;
      const newBlocks = [...state.document.blocks];
      const [removed] = newBlocks.splice(fromIndex, 1);
      newBlocks.splice(toIndex, 0, removed);
      return {
        ...state,
        document: {
          ...state.document,
          blocks: newBlocks,
          updatedAt: new Date(),
        },
      };
    }

    case 'SELECT_BLOCK':
      return { ...state, selectedBlockId: action.payload };

    case 'SET_THEME':
      return {
        ...state,
        activeTheme: action.payload,
        document: {
          ...state.document,
          themeId: action.payload.id,
          updatedAt: new Date(),
        },
      };

    case 'SET_DRAGGING':
      return {
        ...state,
        isDragging: action.payload.isDragging,
        draggedBlockId: action.payload.blockId,
      };

    case 'INSERT_BLOCK_AT_CURSOR': {
      const { type, afterBlockId } = action.payload;
      const newBlock = createBlock(type);
      const newBlocks = [...state.document.blocks];

      if (afterBlockId) {
        const index = newBlocks.findIndex((b) => b.id === afterBlockId);
        if (index !== -1) {
          newBlocks.splice(index + 1, 0, newBlock);
        } else {
          newBlocks.push(newBlock);
        }
      } else {
        newBlocks.push(newBlock);
      }

      return {
        ...state,
        document: {
          ...state.document,
          blocks: newBlocks,
          updatedAt: new Date(),
        },
        selectedBlockId: newBlock.id,
      };
    }

    default:
      return state;
  }
}

interface EditorContextValue {
  state: EditorState;
  dispatch: React.Dispatch<EditorAction>;
  themes: EmailTheme[];
}

const EditorContext = createContext<EditorContextValue | null>(null);

export function EditorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(editorReducer, initialState);

  return (
    <EditorContext.Provider value={{ state, dispatch, themes: defaultThemes }}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditor() {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditor must be used within an EditorProvider');
  }
  return context;
}
