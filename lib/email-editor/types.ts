// Core types for the email editor

export interface BlockStyles {
  textAlign?: 'left' | 'center' | 'right';
  color?: string;
  backgroundColor?: string;
  fontSize?: string;
  fontWeight?: string;
  padding?: string;
  margin?: string;
  borderRadius?: string;
  paddingTop?: number;
  paddingBottom?: number;
}

export type BlockType =
  | 'paragraph'
  | 'heading1'
  | 'heading2'
  | 'heading3'
  | 'image'
  | 'button'
  | 'divider'
  | 'columns2'
  | 'columns3';

export interface BaseBlock {
  id: string;
  type: BlockType;
  styles?: BlockStyles;
  themeOverrides?: Partial<BlockStyles>;
}

export interface ParagraphBlock extends BaseBlock {
  type: 'paragraph';
  content: string;
}

export interface HeadingBlock extends BaseBlock {
  type: 'heading1' | 'heading2' | 'heading3';
  content: string;
}

export interface ImageBlock extends BaseBlock {
  type: 'image';
  src: string;
  alt: string;
  width?: number;
  height?: number;
  borderRadius?: number;
}

export interface ButtonBlock extends BaseBlock {
  type: 'button';
  text: string;
  url: string;
  variant?: 'primary' | 'secondary' | 'outline';
  borderRadius?: number;
}

export interface DividerBlock extends BaseBlock {
  type: 'divider';
  style?: 'solid' | 'dashed' | 'dotted';
}

export interface ColumnBlock {
  id: string;
  blocks: Block[];
}

export interface Columns2Block extends BaseBlock {
  type: 'columns2';
  columns: [ColumnBlock, ColumnBlock];
}

export interface Columns3Block extends BaseBlock {
  type: 'columns3';
  columns: [ColumnBlock, ColumnBlock, ColumnBlock];
}

export type Block =
  | ParagraphBlock
  | HeadingBlock
  | ImageBlock
  | ButtonBlock
  | DividerBlock
  | Columns2Block
  | Columns3Block;

export interface EmailTheme {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    neutral: string;
    background: string;
    text: string;
  };
  typography: {
    fontFamily: string;
    baseFontSize: string;
    h1FontSize: string;
    h2FontSize: string;
    h3FontSize: string;
    lineHeight: string;
  };
  spacing: {
    small: string;
    medium: string;
    large: string;
  };
  button: {
    backgroundColor: string;
    textColor: string;
    borderRadius: string;
    padding: string;
  };
  divider: {
    color: string;
    thickness: string;
  };
}

export interface EmailDocument {
  id: string;
  name: string;
  blocks: Block[];
  themeId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface EditorState {
  document: EmailDocument;
  selectedBlockId: string | null;
  activeTheme: EmailTheme;
  isDragging: boolean;
  draggedBlockId: string | null;
}
