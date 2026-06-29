export type BlockType = string;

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
  style: string;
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

export interface LayoutTree {
  pages: LayoutPage[];
}

export interface LayoutPage {
  id: string;
  width: number;
  height: number;
  margins: { top: number; right: number; bottom: number; left: number };
  columns: number;
  blocks: LayoutBlockNode[];
}

export interface LayoutBlockNode {
  blockId: string;
  type: BlockType;
  properties: Record<string, any>;
  x: number;
  y: number;
  width: number;
  height: number;
  children: LayoutBlockNode[];
}
