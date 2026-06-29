import React, { useRef, useState } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { LayoutEngine } from '../../engine/layout';
import type { Block, BlockType } from '../../schema/document';
import { GripVertical, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface BlockRendererProps {
  sectionId: string;
  block: Block;
  layoutEngine: LayoutEngine;
}

export const BlockRenderer = ({ sectionId, block, layoutEngine }: BlockRendererProps) => {
  const updateBlock = useEditorStore((state) => state.updateBlock);
  const saveSnapshot = useEditorStore((state) => state.saveSnapshot);
  const addBlockAfter = useEditorStore((state) => state.addBlockAfter);
  const deleteBlock = useEditorStore((state) => state.deleteBlock);
  const setSelectedBlocks = useEditorStore((state) => state.setSelectedBlocks);
  const selectedBlockIds = useEditorStore((state) => state.selectedBlockIds);
  
  const [showSlashMenu, setShowSlashMenu] = useState(false);
  const contentRef = useRef<HTMLElement>(null);
  const isSelected = selectedBlockIds.includes(block.id);

  const handleChange = (e: React.FormEvent<HTMLElement>) => {
    const text = e.currentTarget.innerText;
    
    // Slash command trigger
    if (text.endsWith('/')) {
      setShowSlashMenu(true);
    } else {
      setShowSlashMenu(false);
    }

    updateBlock(sectionId, block.id, {
      properties: { ...block.properties, text }
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (showSlashMenu) return; // Let slash menu handle enter if open
      
      const newId = addBlockAfter(sectionId, block.id, 'paragraph');
      saveSnapshot();
      
      // We'd ideally focus the new block here
      setTimeout(() => {
        const newEl = document.getElementById(`block-${newId}`);
        if (newEl) newEl.focus();
      }, 50);
    }
    
    if (e.key === 'Backspace' && contentRef.current?.innerText === '') {
      e.preventDefault();
      deleteBlock(sectionId, block.id);
      saveSnapshot();
    }
  };

  const handleBlur = () => {
    saveSnapshot(); 
    // Small delay so clicks on slash menu can register
    setTimeout(() => setShowSlashMenu(false), 200);
  };

  const handleFocus = () => {
    setSelectedBlocks([block.id]);
  };

  const executeSlashCommand = (type: BlockType) => {
    // Remove the trailing slash
    const text = contentRef.current?.innerText.replace(/\/$/, '') || '';
    updateBlock(sectionId, block.id, {
      type,
      properties: { ...block.properties, text }
    });
    setShowSlashMenu(false);
    saveSnapshot();
  };

  const paginationClasses = layoutEngine.getPaginationStyles(block.type);

  const renderContent = () => {
    switch (block.type) {
      case 'heading': {
        const level = block.properties.level || 1;
        const Tag = `h${level}` as any;
        const sizeClasses = {
          1: 'text-4xl font-bold mt-8 mb-4',
          2: 'text-2xl font-bold mt-6 mb-3',
          3: 'text-xl font-semibold mt-4 mb-2',
        }[level as 1 | 2 | 3] || 'text-lg font-semibold mt-4 mb-2';

        return (
          <Tag
            id={`block-${block.id}`}
            ref={contentRef}
            contentEditable
            suppressContentEditableWarning
            onBlur={handleBlur}
            onFocus={handleFocus}
            onInput={handleChange}
            onKeyDown={handleKeyDown}
            className={`${sizeClasses} ${paginationClasses} outline-none empty:before:content-['Heading'] empty:before:text-gray-400`}
          >
            {block.properties.text}
          </Tag>
        );
      }
      case 'paragraph':
      default:
        return (
          <p
            id={`block-${block.id}`}
            ref={contentRef as any}
            contentEditable
            suppressContentEditableWarning
            onBlur={handleBlur}
            onFocus={handleFocus}
            onInput={handleChange}
            onKeyDown={handleKeyDown}
            className={`min-h-[1.5em] ${paginationClasses} outline-none empty:before:content-["Type_'/'_for_commands"] empty:before:text-gray-400`}
          >
            {block.properties.text}
          </p>
        );
    }
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0 }}
      className={`group relative flex items-start -ml-12 pl-12 pr-4 py-1 rounded-lg transition-colors ${isSelected ? 'bg-blue-50/50' : ''}`}
    >
      {/* Hover Toolbar (Notion Style) */}
      <div className="absolute left-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1 cursor-pointer">
        <div className="p-1 hover:bg-gray-200 rounded text-gray-400 hover:text-gray-600" onClick={() => addBlockAfter(sectionId, block.id, 'paragraph')}>
          <Plus className="w-4 h-4" />
        </div>
        <div className="p-1 hover:bg-gray-200 rounded text-gray-400 hover:text-gray-600 cursor-grab">
          <GripVertical className="w-4 h-4" />
        </div>
      </div>

      <div className="flex-1 relative">
        {renderContent()}

        {/* Slash Command Menu Popup */}
        <AnimatePresence>
          {showSlashMenu && (
            <motion.div 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute left-0 top-full mt-1 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50"
            >
              <div className="px-3 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Basic Blocks</div>
              <button onClick={() => executeSlashCommand('paragraph')} className="w-full text-left px-4 py-1.5 text-sm hover:bg-gray-100">Text</button>
              <button onClick={() => executeSlashCommand('heading')} className="w-full text-left px-4 py-1.5 text-sm hover:bg-gray-100">Heading 1</button>
              <button onClick={() => executeSlashCommand('quote')} className="w-full text-left px-4 py-1.5 text-sm hover:bg-gray-100">Quote</button>
              <button onClick={() => executeSlashCommand('divider')} className="w-full text-left px-4 py-1.5 text-sm hover:bg-gray-100">Divider</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
