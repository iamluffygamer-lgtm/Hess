import { create } from 'zustand';
import { createDocument, createBlock } from '../schema/document';
import type { StudioDocument, Block, BlockType } from '../schema/document';

interface EditorState {
  // Document State
  document: StudioDocument | null;
  history: StudioDocument[];
  historyIndex: number;
  
  // UI State
  currentView: 'welcome' | 'editor';
  selectedBlockIds: string[];
  hoveredBlockId: string | null;
  zoomLevel: number;
  
  // Document Actions
  createNewProject: (title: string) => void;
  updateDocument: (newDoc: StudioDocument) => void;
  updateBlock: (sectionId: string, blockId: string, updates: Partial<Block>) => void;
  addBlockAfter: (sectionId: string, blockId: string, type: BlockType) => string; // returns new block ID
  deleteBlock: (sectionId: string, blockId: string) => void;
  
  // UI Actions
  setView: (view: 'welcome' | 'editor') => void;
  setSelectedBlocks: (ids: string[]) => void;
  setHoveredBlock: (id: string | null) => void;
  setZoom: (zoom: number) => void;

  // History Actions
  undo: () => void;
  redo: () => void;
  saveSnapshot: () => void;
}

export const useEditorStore = create<EditorState>((set, get) => {
  return {
    document: null,
    history: [],
    historyIndex: -1,
    
    currentView: 'welcome',
    selectedBlockIds: [],
    hoveredBlockId: null,
    zoomLevel: 1.0,
    
    createNewProject: (title) => {
      const doc = createDocument(title, 'User');
      set({ 
        document: doc, 
        history: [doc], 
        historyIndex: 0,
        currentView: 'editor',
        selectedBlockIds: []
      });
    },

    setView: (view) => set({ currentView: view }),
    setSelectedBlocks: (ids) => set({ selectedBlockIds: ids }),
    setHoveredBlock: (id) => set({ hoveredBlockId: id }),
    setZoom: (zoom) => set({ zoomLevel: zoom }),

    updateDocument: (newDoc) => {
      set({ document: newDoc });
    },
    
    updateBlock: (sectionId, blockId, updates) => {
      const { document } = get();
      if (!document) return;
      
      const newDoc = JSON.parse(JSON.stringify(document)) as StudioDocument;
      const section = newDoc.sections.find(s => s.id === sectionId);
      
      if (section) {
        const updateInTree = (blocks: Block[]): boolean => {
          for (let i = 0; i < blocks.length; i++) {
            if (blocks[i].id === blockId) {
              blocks[i] = { ...blocks[i], ...updates, metadata: { ...blocks[i].metadata, updated: Date.now() } };
              return true;
            }
            if (blocks[i].children && blocks[i].children.length > 0) {
              if (updateInTree(blocks[i].children)) return true;
            }
          }
          return false;
        };
        updateInTree(section.children);
      }
      
      set({ document: newDoc });
    },

    addBlockAfter: (sectionId, blockId, type) => {
      const { document } = get();
      if (!document) return '';
      
      const newDoc = JSON.parse(JSON.stringify(document)) as StudioDocument;
      const section = newDoc.sections.find(s => s.id === sectionId);
      const newBlock = createBlock(type, type === 'paragraph' ? { text: '' } : {});
      
      if (section) {
        const addInTree = (blocks: Block[]): boolean => {
          for (let i = 0; i < blocks.length; i++) {
            if (blocks[i].id === blockId) {
              blocks.splice(i + 1, 0, newBlock);
              return true;
            }
            if (blocks[i].children && blocks[i].children.length > 0) {
              if (addInTree(blocks[i].children)) return true;
            }
          }
          return false;
        };
        addInTree(section.children);
      }
      
      set({ document: newDoc });
      return newBlock.id;
    },

    deleteBlock: (sectionId, blockId) => {
      const { document } = get();
      if (!document) return;
      
      const newDoc = JSON.parse(JSON.stringify(document)) as StudioDocument;
      const section = newDoc.sections.find(s => s.id === sectionId);
      
      if (section) {
        const deleteInTree = (blocks: Block[]): boolean => {
          for (let i = 0; i < blocks.length; i++) {
            if (blocks[i].id === blockId) {
              blocks.splice(i, 1);
              return true;
            }
            if (blocks[i].children && blocks[i].children.length > 0) {
              if (deleteInTree(blocks[i].children)) return true;
            }
          }
          return false;
        };
        deleteInTree(section.children);
      }
      
      set({ document: newDoc });
    },
    
    saveSnapshot: () => {
      const { document, history, historyIndex } = get();
      if (!document) return;
      
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(document);
      
      set({
        history: newHistory,
        historyIndex: newHistory.length - 1
      });
    },
    
    undo: () => {
      const { history, historyIndex } = get();
      if (historyIndex > 0) {
        set({
          historyIndex: historyIndex - 1,
          document: history[historyIndex - 1]
        });
      }
    },
    
    redo: () => {
      const { history, historyIndex } = get();
      if (historyIndex < history.length - 1) {
        set({
          historyIndex: historyIndex + 1,
          document: history[historyIndex + 1]
        });
      }
    }
  };
});
