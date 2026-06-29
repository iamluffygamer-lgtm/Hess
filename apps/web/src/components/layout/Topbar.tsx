import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { Search, ZoomIn, ZoomOut } from 'lucide-react';

export const Topbar: React.FC = () => {
  const { currentView, setView, document, zoomLevel, setZoom } = useEditorStore();

  if (currentView === 'welcome') {
    return (
      <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200">
        <h1 className="font-bold text-gray-900 tracking-tight">Studio</h1>
      </div>
    );
  }

  const handleSave = () => {
    if (!document) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(document, null, 2));
    const downloadAnchorNode = window.document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${document.metadata.title || 'Untitled'}.stdoc`);
    window.document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleZoom = (level: number) => {
    setZoom(Math.max(0.25, Math.min(2.0, level)));
  };

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-gray-200 text-gray-800">
      
      {/* Left: Branding & Actions */}
      <div className="flex items-center space-x-4">
        <button onClick={() => setView('welcome')} className="font-bold text-gray-900 tracking-tight hover:text-blue-600 transition-colors">
          Studio
        </button>
        <div className="h-4 w-px bg-gray-300"></div>
        
        {/* Workflows Menu */}
        <div className="flex space-x-1">
          <button className="px-2 py-1 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded">File</button>
          <button className="px-2 py-1 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded">Insert</button>
          <button className="px-2 py-1 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded">Design</button>
          <button className="px-2 py-1 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded">View</button>
        </div>
      </div>

      {/* Center: Document Title & Command Palette Hint */}
      <div className="flex-1 flex justify-center">
        <button className="flex items-center space-x-2 px-32 py-1.5 bg-gray-50 border border-gray-200 rounded-md text-gray-500 hover:bg-gray-100 transition-colors group">
          <Search className="w-3.5 h-3.5" />
          <span className="text-xs font-medium">{document?.metadata.title}</span>
          <span className="text-[10px] bg-white border border-gray-200 px-1.5 rounded text-gray-400 group-hover:border-gray-300">Ctrl K</span>
        </button>
      </div>
      
      {/* Right: Zoom & Export */}
      <div className="flex items-center space-x-4">
        
        {/* Zoom Controls */}
        <div className="flex items-center space-x-1">
          <button onClick={() => handleZoom(zoomLevel - 0.25)} className="p-1 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded"><ZoomOut className="w-4 h-4" /></button>
          <span className="text-xs font-medium text-gray-600 w-10 text-center">{Math.round(zoomLevel * 100)}%</span>
          <button onClick={() => handleZoom(zoomLevel + 0.25)} className="p-1 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded"><ZoomIn className="w-4 h-4" /></button>
        </div>

        <div className="h-4 w-px bg-gray-300"></div>

        <button 
          className="px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          onClick={handleSave}
        >
          Save .stdoc
        </button>

        <button 
          className="px-3 py-1.5 text-xs font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-sm"
          onClick={() => window.print()}
        >
          Publish
        </button>
      </div>
    </div>
  );
};
