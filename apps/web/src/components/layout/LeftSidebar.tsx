import React, { useState } from 'react';
import { Layers, Library, PaintBucket, Sparkles, History, FolderOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TABS = [
  { id: 'project', icon: FolderOpen, label: 'Project' },
  { id: 'outline', icon: Layers, label: 'Outline' },
  { id: 'library', icon: Library, label: 'Library' },
  { id: 'design', icon: PaintBucket, label: 'Design' },
  { id: 'ai', icon: Sparkles, label: 'AI' },
  { id: 'history', icon: History, label: 'History' },
];

export const LeftSidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState('outline');

  return (
    <div className="flex h-full text-gray-800">
      {/* Tab Strip */}
      <div className="w-14 border-r border-gray-200 bg-gray-50 flex flex-col items-center py-4 space-y-4">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`p-2 rounded-lg transition-colors relative ${
              activeTab === tab.id ? 'text-blue-600 bg-blue-50' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
            }`}
            title={tab.label}
          >
            <tab.icon className="w-5 h-5" />
            {activeTab === tab.id && (
              <motion.div 
                layoutId="activeTabIndicator"
                className="absolute left-0 top-0 bottom-0 w-0.5 bg-blue-600 rounded-r-full"
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white">
        <div className="px-4 py-3 border-b border-gray-100 flex-none">
          <h2 className="text-sm font-semibold capitalize">{activeTab}</h2>
        </div>
        
        <div className="flex-1 overflow-auto p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.15 }}
            >
              {activeTab === 'outline' && (
                <div className="text-sm text-gray-500">
                  Document Navigator (Pages {'>'} Sections {'>'} Blocks) will go here.
                </div>
              )}
              {activeTab === 'library' && (
                <div className="text-sm text-gray-500">
                  Components, Fonts, and Assets will go here.
                </div>
              )}
              {/* Other tab contents */}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
