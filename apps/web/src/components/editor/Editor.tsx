import React, { useMemo } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { BlockRenderer } from './BlockRenderer';
import { LayoutEngine } from '../../engine/layout';


export const Editor: React.FC = () => {
  const document = useEditorStore((state) => state.document);
  const zoomLevel = useEditorStore((state) => state.zoomLevel);
  const setSelectedBlocks = useEditorStore((state) => state.setSelectedBlocks);

  const layoutEngine = useMemo(() => {
    return document ? new LayoutEngine(document) : null;
  }, [document]);

  if (!document || !layoutEngine) return null;

  // Handle clicking on the canvas background to deselect
  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setSelectedBlocks([]);
    }
  };

  return (
    <div 
      className="flex-1 w-full flex justify-center cursor-default"
      onClick={handleCanvasClick}
    >
      <div 
        className="document-container bg-white shadow-2xl transition-transform duration-200 origin-top"
        style={{ 
          width: '210mm', 
          minHeight: '297mm', // A4 aspect ratio base
          transform: `scale(${zoomLevel})`,
          padding: '20mm' // Default margins mapped to the canvas
        }}
      >
        <style>{layoutEngine.getGlobalPrintStyles()}</style>
        
        {document.sections.map((section) => (
          <section key={section.id} className="mb-12 relative z-10">
            {section.children.map((block) => (
              <BlockRenderer
                key={block.id}
                sectionId={section.id}
                block={block}
                layoutEngine={layoutEngine}
              />
            ))}
            
            {/* If the section is entirely empty, give a place to click to start typing */}
            {section.children.length === 0 && (
              <p className="text-gray-300 italic">Type '/' for commands...</p>
            )}
          </section>
        ))}
      </div>
    </div>
  );
};
