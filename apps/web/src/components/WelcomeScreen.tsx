import React from 'react';
import { useEditorStore } from '../store/editorStore';
import { FileText, File, Book, FileBarChart, PenTool } from 'lucide-react';
import { motion } from 'framer-motion';

export const WelcomeScreen: React.FC = () => {
  const createNewProject = useEditorStore((state) => state.createNewProject);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-8">
      <motion.div 
        className="w-full max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-3">Studio</h1>
          <p className="text-gray-500 text-lg">Design Documents.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* New Project Templates */}
          <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Start New</h2>
            
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => createNewProject('Blank Document')} className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-100 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors group">
                <FileText className="w-8 h-8 text-gray-400 group-hover:text-blue-500 mb-2" />
                <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">Blank</span>
              </button>
              
              <button onClick={() => createNewProject('Research Paper')} className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-100 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors group">
                <Book className="w-8 h-8 text-gray-400 group-hover:text-blue-500 mb-2" />
                <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">Research Paper</span>
              </button>
              
              <button onClick={() => createNewProject('Resume')} className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-100 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors group">
                <File className="w-8 h-8 text-gray-400 group-hover:text-blue-500 mb-2" />
                <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">Resume</span>
              </button>

              <button onClick={() => createNewProject('Business Report')} className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-100 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors group">
                <FileBarChart className="w-8 h-8 text-gray-400 group-hover:text-blue-500 mb-2" />
                <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">Report</span>
              </button>
            </div>
          </motion.div>

          {/* Recent Projects Placeholder */}
          <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Recent</h2>
            
            <div className="flex flex-col items-center justify-center h-48 text-gray-400">
              <PenTool className="w-10 h-10 mb-3 opacity-20" />
              <p className="text-sm">No recent projects</p>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between gap-3">
              <button className="flex-1 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200">
                Import PDF
              </button>
              <button className="flex-1 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200">
                Open .stdoc
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
