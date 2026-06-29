export type BlockType =
  | 'paragraph'
  | 'heading'
  | 'image'
  | 'table'
  | 'math'
  | 'diagram'
  | 'quote'
  | 'code'
  | 'callout'
  | 'checklist'
  | 'columns'
  | 'divider';

export interface BlockMetadata {
  created: number;
  updated: number;
  author: string;
  comments?: any[];
  locked?: boolean;
  hidden?: boolean;
}

export interface Block {
  id: string;
  type: BlockType;
  properties: Record<string, any>;
  children: Block[];
  style: string; // Token mapping
  metadata: BlockMetadata;
}

export interface Section {
  id: string;
  title: string;
  children: Block[];
}

export interface DocumentMetadata {
  title: string;
  created: number;
  updated: number;
  author: string;
  version: string;
  variables: Record<string, string>;
}

export interface StudioDocument {
  metadata: DocumentMetadata;
  theme: string;
  styles: Record<string, any>;
  assets: Record<string, string>;
  sections: Section[];
}

// Utility to create a new block
import { v4 as uuidv4 } from 'uuid';

export function createBlock(
  type: BlockType,
  properties: Record<string, any> = {},
  style: string = 'default',
  author: string = 'System'
): Block {
  const now = Date.now();
  return {
    id: uuidv4(),
    type,
    properties,
    children: [],
    style,
    metadata: {
      created: now,
      updated: now,
      author,
    },
  };
}

export function createDocument(title: string, author: string = 'System'): StudioDocument {
  const now = Date.now();
  return {
    metadata: {
      title,
      created: now,
      updated: now,
      author,
      version: '1.0',
      variables: {
        Author: author,
        Date: new Date(now).toLocaleDateString(),
      },
    },
    theme: 'academic',
    styles: {},
    assets: {},
    sections: [
      {
        id: uuidv4(),
        title: 'Main Section',
        children: [
          createBlock('heading', { level: 1, text: title }, 'Heading1', author),
          createBlock('paragraph', { text: '' }, 'Paragraph', author),
        ],
      },
    ],
  };
}
