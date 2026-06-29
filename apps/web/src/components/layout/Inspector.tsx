import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { motion, AnimatePresence } from 'framer-motion';

export const Inspector: React.FC = () => {
  const selectedBlockIds = useEditorStore((state) => state.selectedBlockIds);
  const hasSelection = selectedBlockIds.length > 0;

  return (
    <div className="flex flex-col h-full bg-white text-gray-800">
      <div className="px-4 py-3 border-b border-gray-100 flex-none">
        <h2 className="text-sm font-semibold">Inspector</h2>
      </div>

      <div className="flex-1 overflow-auto">
        <AnimatePresence mode="wait">
          {!hasSelection ? (
            <motion.div
              key="document-layout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="p-4 space-y-6"
            >
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Layout</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-600 block mb-1">Page Size</label>
                    <select className="w-full text-sm border border-gray-200 rounded-md p-1.5 outline-none">
                      <option>A4</option>
                      <option>Letter</option>
                      <option>Legal</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="text-xs text-gray-600 block mb-1">Margins</label>
                    <input type="range" className="w-full" min="10" max="40" defaultValue="20" />
                  </div>

                  <div>
                    <label className="text-xs text-gray-600 block mb-1">Columns</label>
                    <div className="flex gap-2">
                      <button className="flex-1 border border-blue-600 bg-blue-50 text-blue-700 rounded-md text-xs py-1 font-medium">1</button>
                      <button className="flex-1 border border-gray-200 bg-gray-50 text-gray-600 rounded-md text-xs py-1 font-medium hover:bg-gray-100">2</button>
                      <button className="flex-1 border border-gray-200 bg-gray-50 text-gray-600 rounded-md text-xs py-1 font-medium hover:bg-gray-100">3</button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="block-properties"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="p-4 space-y-6"
            >
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Typography</h3>
                {/* Block specific properties will go here */}
                <div className="text-sm text-gray-500">
                  Editing block: {selectedBlockIds[0]}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
